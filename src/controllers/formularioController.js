const { leerDB, guardarDB, generarID } = require('../utils/db');

// Crear nuevo formulario con categorías y preguntas
const crearFormulario = (req, res) => {
  try {
    const { nombre, descripcion, categorias } = req.body;

    // Validar datos requeridos
    if (!nombre || !categorias || categorias.length === 0) {
      return res.status(400).json({
        mensaje: 'El formulario debe tener un nombre y al menos una categoría'
      });
    }

    const db = leerDB();

    // Validar que las categorías tengan preguntas
    for (let cat of categorias) {
      if (!cat.titulo || !cat.preguntas || cat.preguntas.length === 0) {
        return res.status(400).json({
          mensaje: 'Cada categoría debe tener un título y al menos una pregunta'
        });
      }

      // Validar estructura de preguntas
      for (let preg of cat.preguntas) {
        if (!preg.enunciado) {
          return res.status(400).json({
            mensaje: 'Cada pregunta debe tener un enunciado'
          });
        }
      }
    }

    // Crear nuevo formulario
    const nuevoFormulario = {
      id: generarID(),
      nombre,
      descripcion: descripcion || '',
      categorias: categorias.map((cat, catIndex) => ({
        id: generarID(),
        titulo: cat.titulo,
        orden: catIndex,
        preguntas: cat.preguntas.map((preg, pregIndex) => ({
          id: generarID(),
          enunciado: preg.enunciado,
          imagen: preg.imagen || null,
          orden: pregIndex
        }))
      })),
      revision: 1,
      fechaCreacion: new Date().toISOString(),
      activo: true
    };

    db.formularios.push(nuevoFormulario);
    guardarDB(db);

    res.status(201).json({
      mensaje: 'Formulario creado exitosamente',
      formulario: nuevoFormulario
    });
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al crear el formulario',
      error: error.message
    });
  }
};

// Obtener todos los formularios cargados
const obtenerFormularios = (req, res) => {
  try {
    const db = leerDB();
    
    // Retornar solo formularios activos (última versión)
    const formulariosActivos = db.formularios.filter(f => f.activo);
    
    res.status(200).json({
      total: formulariosActivos.length,
      formularios: formulariosActivos
    });
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al obtener los formularios',
      error: error.message
    });
  }
};

// Obtener un formulario específico
const obtenerFormulario = (req, res) => {
  try {
    const { id } = req.params;
    const idNumerico = Number(id);
    const db = leerDB();

    const formulario = db.formularios.find(f => Number(f.id) === idNumerico && f.activo);

    if (!formulario) {
      return res.status(404).json({
        mensaje: 'Formulario no encontrado'
      });
    }

    res.status(200).json(formulario);
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al obtener el formulario',
      error: error.message
    });
  }
};

// Obtener formulario realizado (respondido) por una empresa
const obtenerFormularioRealizado = (req, res) => {
  try {
    const { formularioId, empresaId } = req.params;
    const formularioIdNumerico = Number(formularioId);
    const db = leerDB();

    // Buscar el formulario
    const formulario = db.formularios.find(f => Number(f.id) === formularioIdNumerico && f.activo);
    if (!formulario) {
      return res.status(404).json({
        mensaje: 'Formulario no encontrado'
      });
    }

    // Buscar las respuestas de la empresa
    const respuestas = db.respuestasFormularios.find(
      r => Number(r.formularioId) === formularioIdNumerico && r.empresaId === empresaId
    );

    if (!respuestas) {
      return res.status(404).json({
        mensaje: 'No hay respuestas registradas para esta empresa y formulario'
      });
    }

    // Combinar formulario con respuestas
    const formularioRealizado = {
      ...formulario,
      respuestas: respuestas.respuestas,
      fechaRealizacion: respuestas.fechaRealizacion,
      empresaId: respuestas.empresaId
    };

    res.status(200).json(formularioRealizado);
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al obtener el formulario realizado',
      error: error.message
    });
  }
};

// Registrar respuestas de un formulario (completar formulario)
const registrarRespuestas = (req, res) => {
  try {
    const { formularioId } = req.params;
    const formularioIdNumerico = Number(formularioId);
    const { empresaId, respuestas } = req.body;

    if (!empresaId || !respuestas) {
      return res.status(400).json({
        mensaje: 'Se requiere empresaId y respuestas'
      });
    }

    const db = leerDB();

    // Verificar que el formulario exista
    const formulario = db.formularios.find(f => Number(f.id) === formularioIdNumerico && f.activo);
    if (!formulario) {
      return res.status(404).json({
        mensaje: 'Formulario no encontrado'
      });
    }

    // Validar las respuestas
    const respuestasValidas = ['Cumple', 'No cumple', 'N/A'];
    for (let resp of respuestas) {
      if (!respuestasValidas.includes(resp.respuesta)) {
        return res.status(400).json({
          mensaje: `La respuesta debe ser: ${respuestasValidas.join(', ')}`
        });
      }
    }

    // Buscar si ya existen respuestas para esta empresa y formulario
    const indiceRespuestaExistente = db.respuestasFormularios.findIndex(
      r => Number(r.formularioId) === formularioIdNumerico && r.empresaId === empresaId
    );

    const respuestasRegistro = {
      id: generarID(),
      formularioId: formularioIdNumerico,
      empresaId,
      revision: formulario.revision,
      respuestas,
      fechaRealizacion: new Date().toISOString(),
      observaciones: req.body.observaciones || null
    };

    if (indiceRespuestaExistente !== -1) {
      // Actualizar respuestas existentes
      db.respuestasFormularios[indiceRespuestaExistente] = respuestasRegistro;
    } else {
      // Crear nuevo registro de respuestas
      db.respuestasFormularios.push(respuestasRegistro);
    }

    guardarDB(db);

    res.status(201).json({
      mensaje: 'Respuestas registradas exitosamente',
      respuestas: respuestasRegistro
    });
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al registrar las respuestas',
      error: error.message
    });
  }
};

// Obtener todas las respuestas de una empresa
const obtenerRespuestasEmpresa = (req, res) => {
  try {
    const { empresaId } = req.params;
    const db = leerDB();

    const respuestas = db.respuestasFormularios.filter(
      r => r.empresaId === empresaId
    );

    if (respuestas.length === 0) {
      return res.status(404).json({
        mensaje: 'No hay respuestas registradas para esta empresa'
      });
    }

    res.status(200).json({
      total: respuestas.length,
      empresaId,
      respuestas
    });
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al obtener las respuestas de la empresa',
      error: error.message
    });
  }
};

// Actualizar formulario (crear nueva versión)
const actualizarFormulario = (req, res) => {
  try {
    const { id } = req.params;
    const idNumerico = Number(id);
    const { nombre, descripcion, categorias } = req.body;
    const db = leerDB();

    // Buscar formulario actual
    const formularioAnterior = db.formularios.find(f => Number(f.id) === idNumerico && f.activo);
    if (!formularioAnterior) {
      return res.status(404).json({
        mensaje: 'Formulario no encontrado'
      });
    }

    // Marcar el anterior como inactivo
    formularioAnterior.activo = false;

    // Crear nueva versión
    const nuevoFormulario = {
      id: generarID(),
      idPadre: idNumerico, // Referencia al formulario original
      nombre: nombre || formularioAnterior.nombre,
      descripcion: descripcion || formularioAnterior.descripcion,
      categorias: categorias.map((cat, catIndex) => ({
        id: generarID(),
        titulo: cat.titulo,
        orden: catIndex,
        preguntas: cat.preguntas.map((preg, pregIndex) => ({
          id: generarID(),
          enunciado: preg.enunciado,
          imagen: preg.imagen || null,
          orden: pregIndex
        }))
      })),
      revision: formularioAnterior.revision + 1,
      fechaCreacion: new Date().toISOString(),
      activo: true
    };

    db.formularios.push(nuevoFormulario);
    guardarDB(db);

    res.status(200).json({
      mensaje: 'Formulario actualizado exitosamente. Nueva versión creada.',
      formulario: nuevoFormulario
    });
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al actualizar el formulario',
      error: error.message
    });
  }
};

module.exports = {
  crearFormulario,
  obtenerFormularios,
  obtenerFormulario,
  obtenerFormularioRealizado,
  registrarRespuestas,
  obtenerRespuestasEmpresa,
  actualizarFormulario
};
