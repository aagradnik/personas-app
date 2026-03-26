# 🏗️ ESTRUCTURA DETALLADA DEL PROYECTO

## 📂 Árbol de archivos

```
personas-app/
│
├── 📄 README.md                    # Documentación principal
├── 📄 INSTALACION_RAPIDA.md        # Guía rápida (5 min)
├── 📄 GUIA_CODIGO.md               # Explicación del código
├── 📄 EJEMPLOS_PRUEBA.md           # Ejemplos de API
├── 📄 ESTRUCTURA.md                # Este archivo
├── 📄 .gitignore                   # Archivos a ignorar en Git
│
├── 📁 frontend/                    # CAPA DE PRESENTACIÓN
│   ├── 📄 index.html               # Estructura HTML
│   ├── 📄 styles.css               # Estilos CSS
│   └── 📄 app.js                   # Lógica JavaScript
│
├── 📁 backend/                     # CAPA DE LÓGICA DE NEGOCIO
│   ├── 📄 server.js                # Servidor Express principal
│   ├── 📄 package.json             # Dependencias NPM
│   ├── package-lock.json           # (Generado al hacer npm install)
│   ├── 📁 node_modules/            # (Generado al hacer npm install)
│   │
│   ├── 📁 routes/
│   │   └── 📄 personas.js          # Rutas/endpoints de API
│   │
│   ├── 📁 controllers/
│   │   └── 📄 personasController.js # Controladores
│   │
│   ├── 📁 models/
│   │   └── 📄 personasModel.js     # Lógica de negocio
│   │
│   ├── 📁 middleware/
│   │   └── 📄 validation.js        # Validación de datos
│   │
│   └── 📁 db/
│       └── 📄 database.js          # CAPA DE DATOS
│
├── 📁 database/                    # BASE DE DATOS
│   ├── 📄 schema.sql               # Script de creación
│   └── personas.db                 # (Generado al iniciar servidor)
│
└── 📄 node_modules/                # (Generado al hacer npm install)
```

---

## 🔄 Flujo de datos visual

```
┌─────────────────────────────────────────────────────────────────┐
│                      NAVEGADOR DEL USUARIO                      │
│                    (Frontend - Presentación)                     │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ index.html (UI)                                          │   │
│  │ - Menú: Cargar / Listar                                 │   │
│  │ - Formulario de entrada                                 │   │
│  │ - Tabla de resultados                                   │   │
│  │ - Modal para editar                                     │   │
│  └──────────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ app.js (Lógica del cliente)                              │   │
│  │ - Validación local                                       │   │
│  │ - Llamadas HTTP a API                                    │   │
│  │ - Actualizar DOM                                         │   │
│  └──────────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ styles.css (Presentación)                                │   │
│  │ - Diseño responsive                                      │   │
│  │ - Colores y tipografía                                   │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              ↕
                    HTTP Requests/Responses
                              ↕
┌─────────────────────────────────────────────────────────────────┐
│                   SERVIDOR NODE.JS:3000                         │
│              (Backend - Lógica de Negocio)                      │
│                                                                  │
│  server.js                                                       │
│  - Express app                                                   │
│  - CORS habilitado                                               │
│  - Enrutamiento                                                  │
│                                                                  │
│  routes/personas.js                                              │
│  - GET    /api/personas       → Listar todas                    │
│  - GET    /api/personas/:id   → Obtener por ID                  │
│  - POST   /api/personas       → Crear nueva                     │
│  - PUT    /api/personas/:id   → Actualizar                      │
│  - DELETE /api/personas/:id   → Eliminar                        │
│                                                                  │
│  middleware/validation.js                                        │
│  - Validar campos requeridos                                     │
│  - Validar formato de datos                                      │
│  - Prevenir datos inválidos                                      │
│                                                                  │
│  controllers/personasController.js                               │
│  - Procesar solicitudes HTTP                                     │
│  - Llamar a modelos                                              │
│  - Retornar respuestas JSON                                      │
│                                                                  │
│  models/personasModel.js                                         │
│  - Lógica de negocio                                             │
│  - Validaciones adicionales                                      │
│  - Llamadas a base de datos                                      │
└─────────────────────────────────────────────────────────────────┘
                              ↕
                        SQL Queries
                              ↕
┌─────────────────────────────────────────────────────────────────┐
│                    CAPA DE DATOS / BD                            │
│                                                                  │
│  db/database.js                                                  │
│  - Conexión a SQLite                                             │
│  - Ejecutar queries                                              │
│  - CRUD operations                                               │
│                                                                  │
│  database/personas.db                                            │
│  - Almacenamiento persistente                                    │
│  - Tabla: personas {id, nombre, apellido, edad, email}          │
│  - Índices para optimización                                     │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📝 Descripción de cada archivo

### 🎨 FRONTEND

#### `frontend/index.html`
```
Responsabilidad: Estructura y contenido
Contiene:
  - Encabezado con título
  - Menú de navegación (2 tabs)
  - Formulario para cargar persona
  - Tabla para listar personas
  - Modal para editar
  - Imports de CSS y JavaScript
```

#### `frontend/styles.css`
```
Responsabilidad: Presentación visual
Contiene:
  - Variables de colores
  - Estilos del layout
  - Formularios
  - Tabla
  - Modal
  - Responsive design
  - Animaciones
```

#### `frontend/app.js`
```
Responsabilidad: Lógica del cliente
Contiene:
  - Manejo de eventos (submit, click)
  - Validación de formularios
  - Llamadas HTTP (fetch)
  - Renderización de datos
  - Manipulación del DOM
  - Mensajes de error/éxito
```

---

### 🖥️ BACKEND

#### `backend/server.js`
```
Responsabilidad: Configuración del servidor
Contiene:
  - Express app
  - Middleware (CORS, JSON parser)
  - Static files
  - Rutas de API
  - Manejo de errores
  - Escucha en puerto 3000
```

#### `backend/routes/personas.js`
```
Responsabilidad: Definir endpoints HTTP
Contiene:
  - GET /api/personas
  - GET /api/personas/:id
  - POST /api/personas
  - PUT /api/personas/:id
  - DELETE /api/personas/:id
  - Middleware de validación
```

#### `backend/controllers/personasController.js`
```
Responsabilidad: Procesar solicitudes
Contiene:
  - getAllPersonas()
  - getPersonaById()
  - createPersona()
  - updatePersona()
  - deletePersona()
  - Manejo de respuestas HTTP
```

#### `backend/models/personasModel.js`
```
Responsabilidad: Lógica de negocio
Contiene:
  - Validaciones de negocio
  - Cálculos
  - Llamadas a base de datos
  - Retorno de datos procesados
```

#### `backend/middleware/validation.js`
```
Responsabilidad: Validar entrada
Contiene:
  - validarCamposRequeridos()
  - validarFormato()
  - Errores de validación
```

#### `backend/db/database.js`
```
Responsabilidad: Acceso a datos
Contiene:
  - Conexión SQLite
  - Métodos CRUD
  - Queries SQL
  - Inicialización de BD
```

---

### 🗄️ BASE DE DATOS

#### `database/schema.sql`
```
Responsabilidad: Definir estructura
Contiene:
  - CREATE TABLE personas
  - Campos (id, nombre, apellido, edad, email)
  - Índices
  - Constraints
```

#### `database/personas.db`
```
Responsabilidad: Almacenar datos
Contiene:
  - Datos reales de personas
  - Se crea automáticamente
  - Binario SQLite3
```

---

## 🔗 Dependencias

### Backend (`backend/package.json`)
```json
{
  "dependencies": {
    "express": "^4.18.2",      // Framework web
    "cors": "^2.8.5",          // Permitir requests cross-origin
    "sqlite3": "^5.1.6"        // Driver SQLite
  }
}
```

---

## ⚙️ Configuración

### Puerto
```javascript
// backend/server.js, línea ~22
const PORT = 3000;
```

### CORS
```javascript
// backend/server.js, línea ~13
app.use(cors());  // Permite requests desde cualquier origen
```

### Ruta BD
```javascript
// backend/db/database.js, línea ~5
const dbPath = path.join(__dirname, '../../database/personas.db');
```

---

## 🔄 Proceso de inicialización

### Al ejecutar `npm start`:

1. **server.js** inicia
2. **Express** se configura
3. **CORS** se habilita
4. **Rutas** se registran
5. **database.js** conecta a SQLite
6. **schema.sql** se verifica
7. **Tabla personas** se crea (si no existe)
8. **Servidor escucha** en puerto 3000
9. **Frontend** se sirve en `/`
10. **API** está disponible en `/api/personas`

---

## 🛡️ Capas de seguridad

```
1. FRONTEND
   └─ Validación local
      └─ Retroalimentación inmediata

2. MIDDLEWARE
   └─ Validación de entrada
      └─ Previene datos malos

3. MODEL
   └─ Lógica de negocio
      └─ Reglas de negocio

4. DATABASE
   └─ Queries parametrizadas
      └─ Previene SQL injection
```

---

## 📈 Escalabilidad

Este proyecto es fácil de extender:

```
Nueva funcionalidad = Repetir patrón

├─ Frontend: Agregar botón/formulario
├─ Routes: Agregar endpoint
├─ Controller: Agregar método
├─ Model: Agregar lógica
└─ Database: Agregar query
```

---

## 🧪 Puntos de prueba

```
Frontend
├─ Validación de formularios
├─ Renderización de tabla
├─ Modales
└─ Llamadas a API

Backend
├─ Validación de entrada
├─ Lógica de negocio
├─ Queries SQL
└─ Manejo de errores
```

---

## 📊 Estadísticas

| Métrica | Valor |
|---------|-------|
| Archivos totales | 16+ |
| Líneas de código | ~1500+ |
| Endpoints | 5 |
| Tablas BD | 1 |
| Índices | 2 |
| Dependencias | 3 |
| Capas arquitectónicas | 3 |

---

**¡Estructura lista para desarrollo y mantenimiento! 🚀**
