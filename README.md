# 👥 Aplicación de Gestión de Personas

Una aplicación web de gestión de personas con arquitectura de tres capas (Frontend, API y Acceso a Datos).

---

## 📋 PROPUESTA DE STACK TECNOLÓGICO

| Capa | Tecnología | Descripción |
|------|-----------|-------------|
| **Frontend** | HTML5, CSS3, JavaScript Vanilla | Interfaz de usuario simple y responsive |
| **Backend/API** | Node.js + Express | Servidor HTTP y endpoints RESTful |
| **Base de Datos** | SQLite 3 | Base de datos ligera, sin instalación compleja |
| **Validación** | Middleware personalizado | Validación en servidor |

**Justificación:**
- **SQLite**: Perfecto para desarrollo local. No requiere instalación de servidor. Fácil de compartir y ejecutar.
- **Node.js + Express**: Rápido de configurar, fácil de entender, gran comunidad.
- **JavaScript Vanilla**: Sin dependencias adicionales en frontend, carga rápida.

---

## 📁 ESTRUCTURA DEL PROYECTO

```
personas-app/
├── frontend/
│   ├── index.html          # Estructura HTML
│   ├── styles.css          # Estilos CSS
│   └── app.js              # Lógica del cliente
│
├── backend/
│   ├── server.js           # Servidor Express principal
│   ├── package.json        # Dependencias Node.js
│   ├── routes/
│   │   └── personas.js     # Definición de endpoints
│   ├── controllers/
│   │   └── personasController.js  # Lógica de solicitudes HTTP
│   ├── models/
│   │   └── personasModel.js       # Lógica de negocio
│   ├── middleware/
│   │   └── validation.js   # Validación de datos
│   └── db/
│       └── database.js     # Capa de acceso a datos
│
├── database/
│   └── schema.sql          # Script de creación de BD
│
└── README.md               # Este archivo
```

---

## 🗄️ MODELO DE DATOS

### Tabla: `personas`

| Campo | Tipo | Restricciones | Descripción |
|-------|------|---------------|-------------|
| **id** | INTEGER | PRIMARY KEY, AUTOINCREMENT | Identificador único |
| **nombre** | TEXT | NOT NULL | Nombre de la persona |
| **apellido** | TEXT | NOT NULL | Apellido de la persona |
| **edad** | INTEGER | NOT NULL | Edad (debe ser > 0) |
| **email** | TEXT | NOT NULL | Correo electrónico |
| **fecha_creacion** | DATETIME | DEFAULT CURRENT_TIMESTAMP | Fecha de registro |

### Índices
- `idx_apellido`: Optimiza búsquedas y ordenamiento por apellido
- `idx_nombre`: Optimiza búsquedas por nombre

---

## 🔌 ENDPOINTS DE LA API

Base URL: `http://localhost:3000/api/personas`

### 1. GET `/api/personas`
**Obtener todas las personas ordenadas alfabéticamente**

```http
GET /api/personas
```

**Respuesta exitosa (200):**
```json
{
  "exito": true,
  "cantidad": 2,
  "datos": [
    {
      "id": 1,
      "nombre": "Juan",
      "apellido": "Pérez",
      "edad": 30,
      "email": "juan@example.com",
      "fecha_creacion": "2024-03-26 10:30:00"
    },
    {
      "id": 2,
      "nombre": "María",
      "apellido": "García",
      "edad": 28,
      "email": "maria@example.com",
      "fecha_creacion": "2024-03-26 10:32:00"
    }
  ]
}
```

---

### 2. GET `/api/personas/:id`
**Obtener una persona por su ID**

```http
GET /api/personas/1
```

**Respuesta exitosa (200):**
```json
{
  "exito": true,
  "datos": {
    "id": 1,
    "nombre": "Juan",
    "apellido": "Pérez",
    "edad": 30,
    "email": "juan@example.com"
  }
}
```

---

### 3. POST `/api/personas`
**Crear una nueva persona**

```http
POST /api/personas
Content-Type: application/json

{
  "nombre": "Carlos",
  "apellido": "López",
  "edad": 35,
  "email": "carlos@example.com"
}
```

**Validaciones:**
- ✓ Todos los campos son obligatorios
- ✓ La edad debe ser numérica y > 0
- ✓ Email debe tener formato válido

**Respuesta exitosa (201):**
```json
{
  "exito": true,
  "mensaje": "Persona creada correctamente",
  "datos": {
    "id": 3,
    "nombre": "Carlos",
    "apellido": "López",
    "edad": 35,
    "email": "carlos@example.com"
  }
}
```

**Respuesta error (400):**
```json
{
  "error": "La edad debe ser mayor a cero"
}
```

---

### 4. PUT `/api/personas/:id`
**Actualizar una persona**

```http
PUT /api/personas/1
Content-Type: application/json

{
  "nombre": "Juan",
  "apellido": "Pérez",
  "edad": 31,
  "email": "juannuevo@example.com"
}
```

**Respuesta exitosa (200):**
```json
{
  "exito": true,
  "mensaje": "Persona actualizada correctamente",
  "datos": {
    "id": 1,
    "nombre": "Juan",
    "apellido": "Pérez",
    "edad": 31,
    "email": "juannuevo@example.com"
  }
}
```

---

### 5. DELETE `/api/personas/:id`
**Eliminar una persona**

```http
DELETE /api/personas/1
```

**Respuesta exitosa (200):**
```json
{
  "exito": true,
  "mensaje": "Persona eliminada correctamente"
}
```

---

## 💾 SCRIPT DE CREACIÓN DE BASE DE DATOS

El archivo `database/schema.sql` contiene:

```sql
DROP TABLE IF EXISTS personas;

CREATE TABLE personas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    apellido TEXT NOT NULL,
    edad INTEGER NOT NULL,
    email TEXT NOT NULL,
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_apellido ON personas(apellido);
CREATE INDEX idx_nombre ON personas(nombre);
```

**Nota:** La base de datos se crea automáticamente al iniciar el servidor.

---

## 🏗️ ARQUITECTURA DE TRES CAPAS

### Capa 1: PRESENTACIÓN (Frontend)
**Archivos:** `frontend/index.html`, `frontend/styles.css`, `frontend/app.js`

- Interfaz gráfica responsive
- Menú de navegación
- Formularios con validación en cliente
- Lista de personas con opciones de editar/eliminar
- Modal para editar registros

**Responsabilidades:**
- Capturar datos del usuario
- Mostrar datos en la interfaz
- Validación básica de entrada
- Llamadas a API

---

### Capa 2: LÓGICA DE NEGOCIOS (API/Backend)
**Archivos:** `backend/server.js`, `backend/routes/personas.js`, `backend/controllers/personasController.js`, `backend/middleware/validation.js`

- Servidor Express
- Endpoints RESTful
- Validación de datos
- Lógica de negocio
- Manejo de errores

**Responsabilidades:**
- Recibir solicitudes HTTP
- Validar datos de entrada
- Aplicar reglas de negocio
- Llamar a la capa de datos
- Retornar respuestas JSON

---

### Capa 3: ACCESO A DATOS (Persistencia)
**Archivos:** `backend/models/personasModel.js`, `backend/db/database.js`

- Conexión a SQLite
- Consultas a la base de datos
- CRUD operations
- Gestión de transacciones

**Responsabilidades:**
- Conectar a la BD
- Ejecutar queries SQL
- Manejar errores de BD
- Retornar datos al modelo

---

## 🛠️ FLUJO DE DATOS

```
USUARIO → FRONTEND (UI) → API (Backend) → BASE DE DATOS
                            ↓
                        Validación
                        Lógica
                        Negocio
                            ↓
          ← JSON Response ← Query Results
```

### Ejemplo: Crear una persona

1. **Usuario** ingresa datos en el formulario
2. **Frontend** valida datos localmente
3. **Frontend** envía POST a `/api/personas` con JSON
4. **Backend (Route)** recibe la solicitud
5. **Backend (Middleware)** valida formato y campos obligatorios
6. **Backend (Controller)** procesa la solicitud
7. **Backend (Model)** aplica lógica de negocio
8. **Backend (Database)** inserta en la BD
9. **Backend** retorna respuesta JSON
10. **Frontend** actualiza la interfaz

---

## 🚀 INSTRUCCIONES PARA EJECUTAR LOCALMENTE

### Requisitos previos
- **Node.js** versión 14+ ([descargar](https://nodejs.org/))
- **npm** (viene incluido con Node.js)

### Pasos de instalación

#### 1. Posicionarse en la carpeta del backend
```bash
cd personas-app/backend
```

#### 2. Instalar dependencias
```bash
npm install
```

Esto instalará:
- `express`: Framework web
- `cors`: Para permitir peticiones desde frontend
- `sqlite3`: Driver de base de datos

#### 3. Iniciar el servidor
```bash
npm start
```

**Salida esperada:**
```
╔════════════════════════════════════════╗
║   SERVIDOR DE PERSONAS INICIADO        ║
║   Puerto: 3000                         ║
║   URL: http://localhost:3000           ║
╚════════════════════════════════════════╝

✓ Conectado a la base de datos SQLite
✓ Tablas creadas correctamente
```

#### 4. Abrir en el navegador
```
http://localhost:3000
```

---

## 📝 USO DE LA APLICACIÓN

### Opción 1: Cargar Persona
1. Ir a la pestaña *"➕ Cargar Persona"*
2. Completar todos los campos:
   - **Nombre**: Texto no vacío
   - **Apellido**: Texto no vacío
   - **Edad**: Número > 0
   - **Email**: Formato válido (ej: usuario@dominio.com)
3. Clic en *"Guardar Persona"*
4. Verá un mensaje de confirmación

### Opción 2: Listar Personas
1. Ir a la pestaña *"📋 Listar Personas"*
2. Se mostrará tabla de personas ordenadas alfabéticamente por apellido y nombre
3. Para cada persona puede:
   - **✏️ Editar**: Modifica los datos
   - **🗑️ Eliminar**: Borra el registro

### Controles adicionales
- **🔄 Refrescar**: Actualiza la lista desde la BD
- Total de personas registradas se muestra arriba de la tabla

---

## ✅ VALIDACIONES

### Al guardar una persona
- ✓ **Nombre**: Obligatorio, no vacío
- ✓ **Apellido**: Obligatorio, no vacío
- ✓ **Edad**: Obligatorio, debe ser número, debe ser > 0
- ✓ **Email**: Obligatorio, debe cumplir formato válido

### Mensajes de error
La aplicación muestra errores claros debajo de cada campo del formulario.

---

## 📊 VALIDACIÓN POSITIVA CHECKLIST

- ✅ Permite cargar persona con nombre, apellido, edad y email
- ✅ Guarda los datos en una base de datos SQLite
- ✅ Permite listar todas las personas cargadas
- ✅ El listado aparece ordenado alfabéticamente (por apellido, luego por nombre)
- ✅ Respeta la estructura en tres capas:
  - Frontend: Interfaz HTML/CSS/JS
  - API: Express con controllers y models
  - Acceso a datos: SQLite con queries

---

## 🔧 SOLUCIÓN DE PROBLEMAS

### "Error: Cannot find module 'express'"
**Solución:** Ejecutar `npm install` en la carpeta `backend`

### "EADDRINUSE: address already in use :::3000"
**Solución:** El puerto 3000 ya está en uso. Opciones:
- Cerrar la aplicación anterior que usa el puerto
- Cambiar el puerto en `backend/server.js` (línea: `const PORT = 3000;`)

### La aplicación no carga datos
**Solución:** Verificar que:
1. El servidor está corriendo (ejecutar `npm start`)
2. No hay errores en la consola del navegador (F12 → Console)
3. La URL es correctamente `http://localhost:3000`

### Base de datos no se crea
**Solución:** Asegurarse de que la carpeta `database/` existe y tiene permisos de escritura

---

## 📱 CARACTERÍSTICAS

✅ Interfaz responsive (funciona en desktop, tablet, mobile)
✅ Menú de navegación intuitivo
✅ Validación en cliente y servidor
✅ Mensajes de retroalimentación
✅ Tabla con ordenamiento automático
✅ Modal para editar registros
✅ Confirmación antes de eliminar
✅ Diseño moderno y limpio
✅ Arquitectura escalable

---

## 📄 LICENCIA

Este proyecto es de código abierto y está disponible bajo licencia MIT.

---

## 👨‍💻 AUTOR

Aplicación desarrollada como ejemplo de arquitectura de tres capas.

---

**¡Listo para usar! 🎉**
