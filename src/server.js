const express = require('express');
const cors = require('cors');
const path = require('path');

const formulariosRoutes = require('./routes/formularios');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/formularios', formulariosRoutes);

// Ruta raíz
app.get('/', (req, res) => {
  res.json({
    mensaje: 'Bienvenido a la API de Formularios de Inspecciones',
    version: '1.0.0',
    endpoints: {
      formularios: {
        crear: 'POST /api/formularios',
        obtenerTodos: 'GET /api/formularios',
        obtenerUno: 'GET /api/formularios/:id',
        actualizar: 'PUT /api/formularios/:id'
      },
      respuestas: {
        registrar: 'POST /api/formularios/:formularioId/respuestas',
        obtenerPorEmpresa: 'GET /api/formularios/:formularioId/empresa/:empresaId',
        obtenerTodasRespuestasEmpresa: 'GET /api/formularios/empresa/:empresaId/respuestas'
      }
    }
  });
});

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({
    mensaje: 'Ruta no encontrada',
    ruta: req.originalUrl
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
  console.log(`Presiona Ctrl+C para detener el servidor`);
});

module.exports = app;
