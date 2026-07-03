# 🚀 Guía de Inicio Rápido

## Requisitos Previos

- **Node.js** v14 o superior
- **npm** o **yarn**

## Instalación y Ejecución

### 1. Instalar dependencias

```bash
npm install
```

### 2. Iniciar el servidor

```bash
npm start
```

El servidor estará disponible en: `http://localhost:3000`

Deberías ver en consola:
```
🚀 Servidor ejecutándose en http://localhost:3000
Presiona Ctrl+C para detener el servidor
```

## Uso de la API

### Con cURL

```bash
# Crear formulario
curl -X POST http://localhost:3000/api/formularios \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Mi Formulario",
    "categorias": [
      {
        "titulo": "Categoría 1",
        "preguntas": [
          {"enunciado": "Pregunta 1"}
        ]
      }
    ]
  }'

# Obtener todos los formularios
curl http://localhost:3000/api/formularios
```

### Con VS Code REST Client

1. Instala la extensión "REST Client" (humao.rest-client)
2. Abre el archivo `examples.http`
3. Haz clic en "Send Request" sobre cualquier solicitud

### Con Postman

1. Importa los ejemplos del archivo `examples.http`
2. Configura la variable `{{baseUrl}}` como `http://localhost:3000/api`
3. Prueba cada endpoint

### Con Thunder Client (VS Code)

1. Instala la extensión "Thunder Client"
2. Copia las solicitudes del archivo `examples.http`
3. Ejecuta las peticiones

## Estructura de Archivos

```
CRUD/
├── src/
│   ├── controllers/
│   │   └── formularioController.js    # Lógica de los formularios
│   ├── routes/
│   │   └── formularios.js             # Definición de rutas
│   ├── utils/
│   │   ├── db.js                      # Funciones de base de datos JSON
│   │   └── validadores.js             # Validaciones
│   ├── data/
│   │   └── db.json                    # Base de datos (se crea automáticamente)
│   └── server.js                      # Punto de entrada del servidor
├── package.json                       # Dependencias y scripts
├── README.md                          # Documentación completa
├── examples.http                      # Ejemplos de solicitudes HTTP
├── QUICKSTART.md                      # Este archivo
└── .gitignore                         # Archivos a ignorar en Git
```

## Operaciones Principales

### 1. Crear un Formulario

```bash
POST /api/formularios
```

**Body:**
```json
{
  "nombre": "Inspección de Seguridad",
  "descripcion": "Evaluación de seguridad industrial",
  "categorias": [
    {
      "titulo": "Área Administrativa",
      "preguntas": [
        {
          "enunciado": "¿La documentación está actualizada?",
          "imagen": null
        }
      ]
    }
  ]
}
```

### 2. Consultar Formularios

```bash
GET /api/formularios
```

Retorna todos los formularios activos (últimas versiones).

### 3. Registrar Respuestas de Inspección

```bash
POST /api/formularios/{formularioId}/respuestas
```

**Body:**
```json
{
  "empresaId": "empresa123",
  "respuestas": [
    {
      "preguntaId": "preg001",
      "respuesta": "Cumple"
    }
  ]
}
```

### 4. Obtener Inspección Realizada

```bash
GET /api/formularios/{formularioId}/empresa/{empresaId}
```

Retorna el formulario con las respuestas de una empresa específica.

### 5. Historial de Inspecciones de una Empresa

```bash
GET /api/formularios/empresa/{empresaId}/respuestas
```

## Respuestas Válidas

Cada pregunta puede responderse con:
- ✅ **Cumple** - Se cumple con el estándar
- ❌ **No cumple** - No se cumple con el estándar
- ⚪ **N/A** - No aplicable

## Versionado de Formularios

Si necesitas actualizar un formulario:

```bash
PUT /api/formularios/{formularioId}
```

Esto:
- ✅ Marca el formulario anterior como inactivo
- ✅ Crea una nueva versión con revisión incrementada
- ✅ Mantiene un historial de todas las versiones

## Persistencia de Datos

Los datos se guardan automáticamente en `src/data/db.json`. 

**Estructura del archivo:**
```json
{
  "formularios": [...],
  "respuestasFormularios": [...]
}
```

## Solución de Problemas

### Error: "Puerto ya en uso"

```bash
# Cambiar puerto en código o usar variable de entorno
PORT=3001 npm start
```

### Error: "No se encuentra el módulo"

```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

### Borrar todos los datos

```bash
# Elimina el archivo db.json y se recreará vacío en la próxima solicitud
rm src/data/db.json
```

## Desarrollo

Para desarrollo con recarga automática:

```bash
npm run dev
```

Requiere tener `nodemon` instalado (incluido en devDependencies).

## Próximas Mejoras (Opcional)

- [ ] Agregar autenticación con JWT
- [ ] Implementar base de datos real (MongoDB, PostgreSQL)
- [ ] Agregar validación de imágenes
- [ ] Implementar paginación
- [ ] Agregar filtros avanzados
- [ ] Crear panel de administración
- [ ] Generar reportes en PDF

## Soporte

Para reportar bugs o sugerencias, contacta al equipo de desarrollo.

---

**Versión:** 1.0.0  
**Última actualización:** 2024
