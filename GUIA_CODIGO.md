# 📚 GUÍA DE CÓDIGO POR CAPA

Esta guía explica el flujo de datos a través de cada capa con ejemplos de código reales.

---

## 🎯 FLUJO COMPLETO: CREAR UNA PERSONA

### 1️⃣ CAPA DE PRESENTACIÓN (Frontend)

**Archivo:** `frontend/app.js`

#### Paso 1: Usuario envía formulario
```javascript
// El usuario completa el formulario y hace clic en "Guardar"
formPersona.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Obtener valores
    const nombre = document.getElementById('nombre').value.trim();
    const apellido = document.getElementById('apellido').value.trim();
    const edad = parseInt(document.getElementById('edad').value, 10);
    const email = document.getElementById('email').value.trim();
    
    // Validación LOCAL (primera línea de defensa)
    if (!validarFormulario(nombre, apellido, edad, email)) {
        return;
    }
    
    // Enviar a la API
    const response = await fetch('http://localhost:3000/api/personas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, apellido, edad, email })
    });
```

---

### 2️⃣ CAPA DE LÓGICA DE NEGOCIO (Backend)

#### Paso 2: Servidor recibe la solicitud

**Archivo:** `backend/server.js`
```javascript
// Express recibe la solicitud POST
const express = require('express');
const app = express();

app.use(express.json());
app.use('/api/personas', personasRoutes);

// La solicitud se enruta automáticamente
```

#### Paso 3: Validación de datos de entrada

**Archivo:** `backend/middleware/validation.js`
```javascript
// Middleware de validación (segunda línea de defensa)
function validarCamposRequeridos(req, res, next) {
    const { nombre, apellido, edad, email } = req.body;
    
    // Verificar que todos los campos existan
    if (!nombre || !apellido || edad === undefined || !email) {
        return res.status(400).json({
            error: 'Todos los campos son obligatorios'
        });
    }
    next();
}

function validarFormato(req, res, next) {
    // Validar que la edad sea > 0
    const edadNum = parseInt(req.body.edad, 10);
    if (edadNum <= 0) {
        return res.status(400).json({
            error: 'La edad debe ser mayor a cero'
        });
    }
    
    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(req.body.email)) {
        return res.status(400).json({
            error: 'El email debe tener un formato válido'
        });
    }
    
    next();
}
```

#### Paso 4: Procesar en el Controlador

**Archivo:** `backend/controllers/personasController.js`
```javascript
// Controller: Maneja la solicitud HTTP
class PersonasController {
    static createPersona(req, res) {
        const personaData = {
            nombre: req.body.nombre,
            apellido: req.body.apellido,
            edad: req.body.edad,
            email: req.body.email
        };
        
        // Delegar al modelo de negocio
        PersonasModel.createPersona(personaData, (err, persona) => {
            if (err) {
                return res.status(400).json({
                    error: 'Error al crear la persona'
                });
            }
            
            res.status(201).json({
                exito: true,
                mensaje: 'Persona creada correctamente',
                datos: persona
            });
        });
    }
}
```

#### Paso 5: Aplicar Lógica de Negocio

**Archivo:** `backend/models/personasModel.js`
```javascript
// Model: Lógica de negocio
class PersonasModel {
    static createPersona(personaData, callback) {
        // Validaciones adicionales si es necesario
        if (personaData.edad <= 0) {
            return callback({ message: 'La edad debe ser mayor a cero' }, null);
        }
        
        // Llamar a la capa de datos
        db.create(personaData, (err, result) => {
            if (err) {
                callback(err, null);
            } else {
                callback(null, result);
            }
        });
    }
}
```

---

### 3️⃣ CAPA DE ACCESO A DATOS (Database)

#### Paso 6: Guardar en la Base de Datos

**Archivo:** `backend/db/database.js`
```javascript
// Base de Datos: Acceso a SQLite
module.exports = {
    create: function(persona, callback) {
        const { nombre, apellido, edad, email } = persona;
        
        // SQL query parametrizado (previene SQL injection)
        const sql = 'INSERT INTO personas (nombre, apellido, edad, email) VALUES (?, ?, ?, ?)';
        
        // Ejecutar en SQLite
        db.run(sql, [nombre, apellido, edad, email], function(err) {
            if (err) {
                callback(err, null);
            } else {
                // Retornar objeto con el ID generado
                callback(null, { 
                    id: this.lastID, 
                    ...persona 
                });
            }
        });
    }
};
```

#### Paso 7: Resultado en la Base de Datos

```sql
-- Tabla personas actualizada:
INSERT INTO personas (nombre, apellido, edad, email) 
VALUES ('Juan', 'Pérez', 30, 'juan@example.com');

-- Resultado:
-- id=1, nombre='Juan', apellido='Pérez', edad=30, email='juan@example.com'
```

---

### 🔄 RESPUESTA DE VUELTA AL FRONTEND

#### Paso 8: Respuesta JSON
```json
{
  "exito": true,
  "mensaje": "Persona creada correctamente",
  "datos": {
    "id": 1,
    "nombre": "Juan",
    "apellido": "Pérez",
    "edad": 30,
    "email": "juan@example.com"
  }
}
```

#### Paso 9: Actualizar UI
```javascript
// Frontend procesa la respuesta
const data = await response.json();

if (response.ok) {
    mostrarMensaje('✓ Persona guardada correctamente', 'success');
    formPersona.reset();
    
    // Redirigir a la pestaña de listado
    setTimeout(() => {
        document.querySelector('[data-tab="listar"]').click();
    }, 1500);
} else {
    mostrarMensaje(data.error, 'error');
}
```

---

## 📋 FLUJO: LISTAR PERSONAS

### Frontend → API → Base de Datos

#### 1. Frontend solicita lista
```javascript
// frontend/app.js
async function cargarPersonas() {
    const response = await fetch('http://localhost:3000/api/personas');
    const data = await response.json();
    
    if (response.ok && data.datos) {
        renderizarTabla(data.datos); // Mostrar en tabla HTML
    }
}
```

#### 2. Backend: Ruta y Controlador
```javascript
// backend/routes/personas.js
router.get('/', PersonasController.getAllPersonas);

// backend/controllers/personasController.js
static getAllPersonas(req, res) {
    PersonasModel.getAllPersonas((err, personas) => {
        res.status(200).json({
            exito: true,
            cantidad: personas.length,
            datos: personas
        });
    });
}
```

#### 3. Modelo y Acceso a Datos
```javascript
// backend/models/personasModel.js
static getAllPersonas(callback) {
    db.getAll((err, rows) => {
        callback(null, rows || []);
    });
}

// backend/db/database.js
getAll: function(callback) {
    // SQL: Ordenado alfabéticamente
    const sql = 'SELECT * FROM personas ORDER BY apellido ASC, nombre ASC';
    db.all(sql, [], callback);
}
```

#### 4. Resultado en Frontend
```javascript
// Tabla renderizada con datos ordenados:
// Apellido  │ Nombre │ Edad │ Email
// └─ García │ María  │  28  │ maria@example.com
// └─ Pérez  │ Juan   │  30  │ juan@example.com
```

---

## 📝 SEPARACIÓN DE RESPONSABILIDADES

### ✅ CORRECTO (Tres capas separadas)
```
Frontend (app.js)          →  Presentación de datos
  ↓
API (controller)           →  Procesar solicitud HTTP
  ↓
Model (personasModel.js)   →  Lógica de negocio
  ↓
Database (database.js)     →  Acceso a datos
  ↓
SQLite                     →  Persistencia
```

### ❌ INCORRECTO (Todo mezclado)
```
Frontend + Backend + Database = Código difícil de mantener
```

---

## 🔐 VALIDACIONES EN CADA CAPA

### Capa 1: Frontend (Validación de UI)
```javascript
// Rápido, mejora UX
if (!nombre || nombre.length === 0) {
    mostrarError('nombre', 'El nombre es obligatorio');
}
```

### Capa 2: Backend Middleware (Validación de Entrada)
```javascript
// Segunda línea de defensa
if (!nombre || nombre.trim() === '') {
    return res.status(400).json({ error: 'Nombre inválido' });
}
```

### Capa 3: Backend Model (Validación de Negocio)
```javascript
// Tercera línea de defensa
if (edad <= 0) {
    return callback({ message: 'Edad debe ser > 0' }, null);
}
```

---

## 📊 EJEMPLO COMPLETO: EDITAR PERSONA

### PUT `/api/personas/1` con datos actualizados

```javascript
// === FRONTEND ===
// Usuario hace clic en "Editar"
function abrirModalEditar(id, nombre, apellido, edad, email) {
    document.getElementById('editId').value = id;
    document.getElementById('editNombre').value = nombre;
    // ... rellenar otros campos
    modal.classList.add('show');
}

// Usuario envía formulario
formEditar.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('editId').value;
    const updatedData = {
        nombre: document.getElementById('editNombre').value,
        apellido: document.getElementById('editApellido').value,
        edad: parseInt(document.getElementById('editEdad').value, 10),
        email: document.getElementById('editEmail').value
    };
    
    const response = await fetch(`http://localhost:3000/api/personas/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData)
    });
});

// === BACKEND ===
// Ruta
router.put('/:id', validarCamposRequeridos, validarFormato, 
    PersonasController.updatePersona);

// Controlador
static updatePersona(req, res) {
    const { id } = req.params;
    const personaData = req.body;
    
    PersonasModel.updatePersona(id, personaData, (err, persona) => {
        res.status(200).json({
            exito: true,
            mensaje: 'Persona actualizada correctamente',
            datos: persona
        });
    });
}

// Modelo
static updatePersona(id, personaData, callback) {
    db.update(id, personaData, callback);
}

// Base de Datos
update: function(id, persona, callback) {
    const sql = 'UPDATE personas SET nombre = ?, apellido = ?, edad = ?, email = ? WHERE id = ?';
    db.run(sql, [persona.nombre, persona.apellido, persona.edad, persona.email, id], callback);
}

// === RESULTADO ===
// La persona se actualiza en SVGANite y el frontend refleja el cambio
```

---

## 🎓 BENEFICIOS DE ESTA ARQUITECTURA

| Beneficio | Descripción |
|-----------|-------------|
| **Mantenibilidad** | Cambios en una capa no afectan las otras |
| **Testabilidad** | Cada capa puede testearse independientemente |
| **Reusabilidad** | El backend puede usarse con otro frontend (ej: mobile) |
| **Escalabilidad** | Fácil agregar funcionalidades sin romper código existente |
| **Claridad** | Responsabilidades bien definidas |
| **Seguridad** | Validación en múltiples niveles |

---

## ✨ RESUMEN

En esta aplicación, cada capa tiene una responsabilidad única:

- **Frontend**: Mostrar información, capturar entrada del usuario
- **API**: Procesar solicitudes, aplicar reglas de negocio
- **Base de Datos**: Almacenar y recuperar datos

Esto permite un código limpio, mantenible y profesional.

---
