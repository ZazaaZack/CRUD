// Validar estructura del formulario
const validarFormulario = (nombre, categorias) => {
  if (!nombre || nombre.trim() === '') {
    return { valido: false, mensaje: 'El nombre del formulario es requerido' };
  }

  if (!categorias || !Array.isArray(categorias) || categorias.length === 0) {
    return { valido: false, mensaje: 'Se requiere al menos una categoría' };
  }

  for (let i = 0; i < categorias.length; i++) {
    const cat = categorias[i];
    
    if (!cat.titulo || cat.titulo.trim() === '') {
      return { valido: false, mensaje: `Categoría ${i + 1}: el título es requerido` };
    }

    if (!cat.preguntas || !Array.isArray(cat.preguntas) || cat.preguntas.length === 0) {
      return { valido: false, mensaje: `Categoría "${cat.titulo}": se requiere al menos una pregunta` };
    }

    for (let j = 0; j < cat.preguntas.length; j++) {
      const preg = cat.preguntas[j];
      
      if (!preg.enunciado || preg.enunciado.trim() === '') {
        return { 
          valido: false, 
          mensaje: `Categoría "${cat.titulo}", Pregunta ${j + 1}: el enunciado es requerido` 
        };
      }
    }
  }

  return { valido: true };
};

// Validar respuestas del formulario
const validarRespuestas = (respuestas) => {
  const respuestasValidas = ['Cumple', 'No cumple', 'N/A'];

  if (!respuestas || !Array.isArray(respuestas) || respuestas.length === 0) {
    return { valido: false, mensaje: 'Se requiere al menos una respuesta' };
  }

  for (let i = 0; i < respuestas.length; i++) {
    const resp = respuestas[i];

    if (!resp.preguntaId) {
      return { valido: false, mensaje: `Respuesta ${i + 1}: preguntaId es requerido` };
    }

    if (!resp.respuesta) {
      return { valido: false, mensaje: `Respuesta ${i + 1}: el valor es requerido` };
    }

    if (!respuestasValidas.includes(resp.respuesta)) {
      return { 
        valido: false, 
        mensaje: `Respuesta ${i + 1}: valor inválido. Debe ser: ${respuestasValidas.join(', ')}` 
      };
    }
  }

  return { valido: true };
};

// Validar empresa
const validarEmpresa = (empresaId) => {
  if (!empresaId || empresaId.trim() === '') {
    return { valido: false, mensaje: 'El ID de la empresa es requerido' };
  }

  return { valido: true };
};

module.exports = {
  validarFormulario,
  validarRespuestas,
  validarEmpresa
};
