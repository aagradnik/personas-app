# 🎨 CAMBIOS RÁPIDOS - Personalización

Guía rápida para personalizar la aplicación sin entender todo el código.

---

## 🎈 CAMBIAR COLORES

### Frontend
Archivo: `frontend/styles.css` (líneas 1-10)

```css
:root {
    --color-primary: #4CAF50;           /* Verde → Cambiar aquí */
    --color-secondary: #2196F3;         /* Azul → Cambiar aquí */
    --color-danger: #F44336;            /* Rojo → Cambiar aquí */
    --color-warning: #FF9800;           /* Naranja → Cambiar aquí */
}
```

**Ejemplo:**
```css
--color-primary: #FF0000;  /* Rojo */
--color-primary: #9C27B0;  /* Púrpura */
--color-primary: #00BCD4;  /* Cian */
```

---

## 📝 CAMBIAR TÍTULO

### Encabezado navegador
Archivo: `frontend/index.html` (línea 7)

```html
<title>Gestión de Personas</title>
<!-- Cambiar a: -->
<title>Sistema de Empleados</title>
```

### Título en la página
Archivo: `frontend/index.html` (línea 26)

```html
<h1>👥 Gestión de Personas</h1>
<!-- Cambiar a: -->
<h1>👨‍💼 Sistema de Empleados</h1>
```

### Subtítulo
Archivo: `frontend/index.html` (línea 27)

```html
<p class="subtitle">Aplicación para administrar persona de manera sencilla</p>
<!-- Cambiar a: -->
<p class="subtitle">Gestiona tu equipo de trabajo de forma eficiente</p>
```

---

## ➕ AGREGAR CAMPOS AL FORMULARIO

### Paso 1: Agregar en HTML
Archivo: `frontend/index.html`

```html
<!-- Agregar después de email -->
<div class="form-group">
    <label for="telefono">Teléfono *</label>
    <input type="tel" id="telefono" name="telefono" required 
           placeholder="Ingrese el teléfono">
    <span class="error-msg" id="errorTelefono"></span>
</div>
```

### Paso 2: Agregar validación
Archivo: `frontend/app.js` (en función validarFormulario)

```javascript
const telefono = document.getElementById('telefono').value.trim();

if (!telefono || telefono.length === 0) {
    mostrarError('telefono', 'El teléfono es obligatorio');
    esValido = false;
}
```

### Paso 3: Agregar en API
Archivo: `backend/db/database.js`

```sql
-- Agregar columna a tabla (en schema.sql también)
CREATE TABLE personas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    apellido TEXT NOT NULL,
    edad INTEGER NOT NULL,
    email TEXT NOT NULL,
    telefono TEXT,  /* ← NUEVO */
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🔐 CAMBIAR VALIDACIONES

### Edad mínima/máxima
Archivo: `backend/middleware/validation.js`

```javascript
// Original: edad > 0
if (edadNum <= 0) {
    return res.status(400).json({ error: 'La edad debe ser mayor a cero' });
}

// Cambiar a:
if (edadNum < 18 || edadNum > 100) {
    return res.status(400).json({ error: 'Edad debe estar entre 18 y 100' });
}
```

### Email obligatorio
Archivo: `backend/middleware/validation.js`

```javascript
// Original: email obligatorio
if (!emailRegex.test(email)) {

// Cambiar a: email opcional
if (email && !emailRegex.test(email)) {
```

---

## 🌍 CAMBIAR PUERTO

Archivo: `backend/server.js` (línea ~22)

```javascript
const PORT = 3000;

// Cambiar a:
const PORT = 5000;   // O cualquier otro puerto disponible
```

**Luego:** Abrir `http://localhost:5000`

---

## 🎨 CAMBIAR ESTILOS DE TABLA

Archivo: `frontend/styles.css` (línea ~380)

```css
.tabla thead {
    background-color: var(--color-light);  /* Color fondo header */
}

.tabla tbody tr:hover {
    background-color: #F9F9F9;  /* Color al pasar mouse */
}
```

---

## 🔤 CAMBIAR FUENTE

### Fuente principal
Archivo: `frontend/styles.css` (línea ~16)

```css
--font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;

/* Cambiar a: */
--font-family: 'Arial', sans-serif;
--font-family: 'Times New Roman', serif;
--font-family: 'Courier New', monospace;
```

---

## ✏️ CAMBIAR ETIQUETAS DEL MENÚ

Archivo: `frontend/index.html` (líneas 48-53)

```html
<button class="menu-btn active" data-tab="cargar">
    ➕ Cargar Persona
</button>
<button class="menu-btn" data-tab="listar">
    📋 Listar Personas
</button>

<!-- Cambiar a: -->
<button class="menu-btn active" data-tab="cargar">
    ➕ Nuevo Empleado
</button>
<button class="menu-btn" data-tab="listar">
    📋 Ver Empleados
</button>
```

---

## 🗄️ CAMBIAR NOMBRE DE TABLA

### En Schema
Archivo: `database/schema.sql`

```sql
DROP TABLE IF EXISTS personas;
CREATE TABLE personas (

-- Cambiar a:
DROP TABLE IF EXISTS empleados;
CREATE TABLE empleados (
```

### En Database
Archivo: `backend/db/database.js` (todos los SQL)

```javascript
// Cambiar "personas" por "empleados" en todos los lugares
const sql = 'SELECT * FROM personas';
// →
const sql = 'SELECT * FROM empleados';
```

---

## 📊 CAMBIAR ORDEN ALFABÉTICO

Archivo: `backend/db/database.js`

```javascript
// Original: por apellido, luego nombre
const sql = 'SELECT * FROM personas ORDER BY apellido ASC, nombre ASC';

// Cambiar a: por nombre
const sql = 'SELECT * FROM personas ORDER BY nombre ASC';

// O por edad
const sql = 'SELECT * FROM personas ORDER BY edad DESC';
```

---

## 🔔 CAMBIAR MENSAJES

### Mensaje de éxito
Archivo: `frontend/app.js` (línea ~84)

```javascript
mostrarMensaje('✓ Persona guardada correctamente', 'success');
// Cambiar a:
mostrarMensaje('✓ ¡Empleado registrado exitosamente!', 'success');
```

### Mensaje de error
Archivo: `frontend/app.js` (línea ~89)

```javascript
mostrarMensaje(data.detalle || 'Error al guardar la persona', 'error');
// Cambiar a:
mostrarMensaje(data.detalle || 'No se pudo guardar el empleado', 'error');
```

---

## 🎬 CAMBIAR ANIMACIÓN

Archivo: `frontend/styles.css` (línea ~140)

```css
.tab-content {
    animation: fadeIn 0.3s ease;  /* 0.3s = duración */
}

/* Cambiar a: */
.tab-content {
    animation: fadeIn 1s ease;  /* Más lento */
}
```

---

## 📱 CAMBIAR RESPONSIVE

Archivo: `frontend/styles.css` (línea ~670)

```css
@media (max-width: 768px) {  /* Breakpoint tablet */

@media (max-width: 480px) {  /* Breakpoint mobile */

/* Cambiar a: */
@media (max-width: 1024px) {  /* Mayor resolución */
```

---

## 🚫 DESHABILITAR VALIDACIÓN

### Edad
Archivo: `backend/middleware/validation.js`

```javascript
if (isNaN(edadNum)) {
    return res.status(400).json({ error: 'La edad debe ser un número' });
} else if (edadNum <= 0) {
    return res.status(400).json({ error: 'La edad debe ser mayor a cero' });
}

/* Comentar para deshabilitar */
```

### Email
Archivo: `backend/middleware/validation.js`

```javascript
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'El email debe tener un formato válido' });
}

/* Comentar para deshabilitar */
```

---

## 🔧 CAMBIAR ANCHO MÁXIMO

Archivo: `frontend/styles.css` (línea ~72)

```css
.container {
    max-width: 1000px;  /* Cambiar a: */
    max-width: 800px;   /* Más angosto */
    max-width: 1200px;  /* Más ancho */
}
```

---

## 📋 AGREGAR COLUMNA A TABLA

Archivo: `frontend/app.js` (función renderizarTabla)

```html
<th>Edad</th>
<th>Email</th>

<!-- Agregar después: -->
<th>Teléfono</th>

<!-- Y en cada fila: -->
<td>${persona.telefono}</td>
```

---

## 🔐 CAMBIAR CONTRASEÑA/AUTENTICACIÓN

Este proyecto no tiene autenticación. Para agregarla:

1. Agregar tabla `usuarios` en BD
2. Agregar validación en servidor
3. Usar tokens JWT
4. Proteger rutas

**Complejidad:** Media-Alta

---

## 🗑️ ELIMINAR FUNCIONALIDADES

### Deshabilitar editar
Archivo: `frontend/index.html` (buscar "Editar")

```html
<button class="btn btn-warning">Editar</button>
<!-- Eliminar o comentar -->
```

### Deshabilitar eliminar
Archivo: `frontend/index.html` (buscar "Eliminar")

```html
<button class="btn btn-danger">Eliminar</button>
<!-- Eliminar o comentar -->
```

---

## 💾 CAMBIAR TIPO DE BASE DE DATOS

**Actual:** SQLite (archivo local)
**Alternativas:**
- PostgreSQL (servidor)
- MySQL (servidor)
- MongoDB (document)

**Complejidad:** Alta
**Cambios:** Backend completo, driver y queries diferentes

---

## 🔄 RESETEAR BASE DE DATOS

1. Eliminar archivo: `database/personas.db`
2. Reiniciar servidor: `npm start`
3. Se crea automáticamente

O ejecutar en terminal:
```bash
rm database/personas.db
npm start
```

---

## ⚙️ CAMBIAR TAMAÑO FUENTE

Archivo: `frontend/styles.css`

```css
body {
    font-size: 16px;  /* Cambiar valor */
}

.header h1 {
    font-size: 2.5em;  /* O aquí para encabezado */
}
```

---

## 📞 CAMBIAR PIE DE PÁGINA

Archivo: `frontend/index.html` (línea final)

```html
<p>Aplicación de Gestión de Personas &copy; 2024 - Arquitectura de 3 Capas</p>

<!-- Cambiar a: -->
<p>&copy; 2024 Mi Empresa - Todos los derechos reservados</p>
```

---

## 🎯 CHECKLIST DE PERSONALIZACIÓN

- ⬜ Cambiar colores
- ⬜ Cambiar título
- ⬜ Agregar campos
- ⬜ Cambiar validaciones
- ⬜ Cambiar puerto
- ⬜ Cambiar fuente
- ⬜ Cambiar mensajes

---

**Recuerda:** Reinicia el servidor después de cambios en backend.

---
