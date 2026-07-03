// Constantes de la aplicación

const RESPUESTAS_VALIDAS = ['Cumple', 'No cumple', 'N/A'];

const MENSAJES = {
  // Formularios
  FORMULARIO_CREADO: 'Formulario creado exitosamente',
  FORMULARIO_ACTUALIZADO: 'Formulario actualizado exitosamente. Nueva versión creada.',
  FORMULARIO_NO_ENCONTRADO: 'Formulario no encontrado',
  FORMULARIOS_OBTENIDOS: 'Formularios obtenidos exitosamente',
  
  // Respuestas
  RESPUESTAS_REGISTRADAS: 'Respuestas registradas exitosamente',
  RESPUESTAS_OBTENIDAS: 'Respuestas obtenidas exitosamente',
  RESPUESTAS_NO_ENCONTRADAS: 'No hay respuestas registradas para esta empresa y formulario',
  
  // Errores validación
  NOMBRE_REQUERIDO: 'El nombre del formulario es requerido',
  CATEGORIAS_REQUERIDAS: 'Se requiere al menos una categoría',
  PREGUNTA_ENUNCIADO_REQUERIDO: 'Cada pregunta debe tener un enunciado',
  RESPUESTA_INVALIDA: 'La respuesta debe ser: Cumple, No cumple, N/A',
  EMPRESA_ID_REQUERIDO: 'El ID de la empresa es requerido',
  RESPUESTAS_REQUERIDAS: 'Se requiere al menos una respuesta'
};

const CODIGOS_HTTP = {
  OK: 200,
  CREADO: 201,
  NO_ENCONTRADO: 404,
  ERROR_VALIDACION: 400,
  ERROR_SERVIDOR: 500
};

module.exports = {
  RESPUESTAS_VALIDAS,
  MENSAJES,
  CODIGOS_HTTP
};
