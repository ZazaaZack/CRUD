const express = require('express');
const router = express.Router();
const {
  crearFormulario,
  obtenerFormularios,
  obtenerFormulario,
  obtenerFormularioRealizado,
  registrarRespuestas,
  obtenerRespuestasEmpresa,
  actualizarFormulario
} = require('../controllers/formularioController');

// Rutas para formularios
router.post('/', crearFormulario);                              // Crear formulario
router.get('/', obtenerFormularios);                            // Obtener todos los formularios
router.get('/:id', obtenerFormulario);                          // Obtener formulario específico
router.put('/:id', actualizarFormulario);                       // Actualizar formulario (nueva versión)

// Rutas para respuestas de formularios
router.post('/:formularioId/respuestas', registrarRespuestas);  // Registrar respuestas
router.get('/:formularioId/empresa/:empresaId', obtenerFormularioRealizado); // Obtener formulario realizado

// Rutas para consultas por empresa
router.get('/empresa/:empresaId/respuestas', obtenerRespuestasEmpresa); // Obtener todas las respuestas de una empresa

module.exports = router;
