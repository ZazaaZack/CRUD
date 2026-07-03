# API de Formularios de Inspecciones

## Estructura del Proyecto

```
CRUD/
├── src/
│   ├── controllers/
│   │   └── formularioController.js    # Lógica de negocio
│   ├── routes/
│   │   └── formularios.js             # Rutas de la API
│   ├── utils/
│   │   └── db.js                      # Utilidades de base de datos
│   ├── data/
│   │   └── db.json                    # Almacenamiento de datos
│   └── server.js                      # Archivo principal del servidor
└── package.json                       # Dependencias del proyecto
```

## Instalación

```bash
npm install
```

## Iniciar el servidor

```bash
npm start
```

O en modo desarrollo:

```bash
npm run dev
```

El servidor se ejecutará en `http://localhost:3000`

---

## Endpoints de la API

### 1. CREAR FORMULARIO
**POST** `/api/formularios`

```json
{
  "nombre": "Formulario de Seguridad Industrial",
  "descripcion": "Inspección de seguridad en planta",
  "categorias": [
    {
      "titulo": "Área de Producción",
      "preguntas": [
        {
          "enunciado": "¿Se cumplen los estándares de seguridad?",
          "imagen": null
        },
        {
          "enunciado": "¿Hay equipo de protección disponible?",
          "imagen": null
        }
      ]
    },
    {
      "titulo": "Área Administrativa",
      "preguntas": [
        {
          "enunciado": "¿La documentación está organizada?",
          "imagen": null
        }
      ]
    }
  ]
}
```

**Respuesta (201):**
```json
{
  "mensaje": "Formulario creado exitosamente",
  "formulario": {
    "id": "abc123xyz",
    "nombre": "Formulario de Seguridad Industrial",
    "descripcion": "Inspección de seguridad en planta",
    "categorias": [...],
    "revision": 1,
    "fechaCreacion": "2024-01-15T10:30:00.000Z",
    "activo": true
  }
}
```

---

### 2. OBTENER TODOS LOS FORMULARIOS
**GET** `/api/formularios`

**Respuesta (200):**
```json
{
  "total": 2,
  "formularios": [
    {
      "id": "abc123xyz",
      "nombre": "Formulario de Seguridad Industrial",
      "descripcion": "Inspección de seguridad en planta",
      "revision": 1,
      "fechaCreacion": "2024-01-15T10:30:00.000Z",
      "activo": true,
      "categorias": [...]
    }
  ]
}
```

---

### 3. OBTENER UN FORMULARIO ESPECÍFICO
**GET** `/api/formularios/:id`

Ejemplo: `GET /api/formularios/abc123xyz`

**Respuesta (200):**
```json
{
  "id": "abc123xyz",
  "nombre": "Formulario de Seguridad Industrial",
  "categorias": [
    {
      "id": "cat001",
      "titulo": "Área de Producción",
      "orden": 0,
      "preguntas": [
        {
          "id": "preg001",
          "enunciado": "¿Se cumplen los estándares de seguridad?",
          "imagen": null,
          "orden": 0
        }
      ]
    }
  ],
  "revision": 1,
  "activo": true
}
```

---

### 4. ACTUALIZAR FORMULARIO (Crear Nueva Versión)
**PUT** `/api/formularios/:id`

El formulario anterior se marca como inactivo y se crea una nueva versión con revisión incrementada.

```json
{
  "nombre": "Formulario de Seguridad Industrial v2",
  "descripcion": "Inspección actualizada",
  "categorias": [
    {
      "titulo": "Área de Producción",
      "preguntas": [
        {
          "enunciado": "¿Se cumplen los estándares de seguridad?",
          "imagen": null
        }
      ]
    }
  ]
}
```

**Respuesta (200):**
```json
{
  "mensaje": "Formulario actualizado exitosamente. Nueva versión creada.",
  "formulario": {
    "id": "def456uvw",
    "idPadre": "abc123xyz",
    "revision": 2,
    "activo": true,
    "categorias": [...]
  }
}
```

---

### 5. REGISTRAR RESPUESTAS (Completar Formulario)
**POST** `/api/formularios/:formularioId/respuestas`

Ejemplo: `POST /api/formularios/abc123xyz/respuestas`

```json
{
  "empresaId": "empresa001",
  "observaciones": "Inspección completada correctamente",
  "respuestas": [
    {
      "preguntaId": "preg001",
      "respuesta": "Cumple"
    },
    {
      "preguntaId": "preg002",
      "respuesta": "No cumple"
    },
    {
      "preguntaId": "preg003",
      "respuesta": "N/A"
    }
  ]
}
```

**Respuesta (201):**
```json
{
  "mensaje": "Respuestas registradas exitosamente",
  "respuestas": {
    "id": "resp001",
    "formularioId": "abc123xyz",
    "empresaId": "empresa001",
    "revision": 1,
    "respuestas": [...],
    "fechaRealizacion": "2024-01-15T11:45:00.000Z",
    "observaciones": "Inspección completada correctamente"
  }
}
```

---

### 6. OBTENER FORMULARIO REALIZADO (Por empresa)
**GET** `/api/formularios/:formularioId/empresa/:empresaId`

Ejemplo: `GET /api/formularios/abc123xyz/empresa/empresa001`

Retorna el formulario completo con las respuestas registradas de la empresa.

**Respuesta (200):**
```json
{
  "id": "abc123xyz",
  "nombre": "Formulario de Seguridad Industrial",
  "categorias": [...],
  "revision": 1,
  "activo": true,
  "respuestas": [
    {
      "preguntaId": "preg001",
      "respuesta": "Cumple"
    }
  ],
  "fechaRealizacion": "2024-01-15T11:45:00.000Z",
  "empresaId": "empresa001"
}
```

---

### 7. OBTENER TODAS LAS RESPUESTAS DE UNA EMPRESA
**GET** `/api/formularios/empresa/:empresaId/respuestas`

Ejemplo: `GET /api/formularios/empresa/empresa001/respuestas`

**Respuesta (200):**
```json
{
  "total": 3,
  "empresaId": "empresa001",
  "respuestas": [
    {
      "id": "resp001",
      "formularioId": "abc123xyz",
      "empresaId": "empresa001",
      "revision": 1,
      "respuestas": [...],
      "fechaRealizacion": "2024-01-15T11:45:00.000Z"
    }
  ]
}
```

---

## Respuestas Válidas

Las respuestas a las preguntas deben ser una de estas opciones:
- **Cumple** - La empresa cumple con el estándar
- **No cumple** - La empresa no cumple con el estándar
- **N/A** - No aplicable

---

## Estructura de Datos (db.json)

```json
{
  "formularios": [
    {
      "id": "abc123xyz",
      "nombre": "Formulario de Seguridad",
      "descripcion": "...",
      "categorias": [
        {
          "id": "cat001",
          "titulo": "Categoría 1",
          "orden": 0,
          "preguntas": [
            {
              "id": "preg001",
              "enunciado": "Pregunta 1",
              "imagen": null,
              "orden": 0
            }
          ]
        }
      ],
      "revision": 1,
      "fechaCreacion": "2024-01-15T10:30:00.000Z",
      "activo": true
    }
  ],
  "respuestasFormularios": [
    {
      "id": "resp001",
      "formularioId": "abc123xyz",
      "empresaId": "empresa001",
      "revision": 1,
      "respuestas": [
        {
          "preguntaId": "preg001",
          "respuesta": "Cumple"
        }
      ],
      "fechaRealizacion": "2024-01-15T11:45:00.000Z",
      "observaciones": "..."
    }
  ]
}
```

---

## Características Principales

✅ **Crear formularios** con categorías y preguntas ordenadas  
✅ **Consultar formularios** cargados en el sistema  
✅ **Registrar respuestas** de inspecciones por empresa  
✅ **Versionado de formularios** - Cada cambio crea una nueva versión  
✅ **Historial de respuestas** - Rastrear todas las inspecciones de una empresa  
✅ **Respuestas validadas** - Solo: Cumple, No cumple, N/A  
✅ **Almacenamiento en JSON** - Sin dependencias de base de datos externa
