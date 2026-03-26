# 👥 APLICACIÓN DE GESTIÓN DE PERSONAS
## Arquitectura de Tres Capas

**Aplicación web profesional para gestionar personas con Frontend, API y Base de Datos.**

---

## 🎯 ¿QUÉ ES ESTO?

Una aplicación completa que demuestra:
- ✅ Arquitectura de 3 capas (Frontend, Backend, Base de Datos)
- ✅ Separación de responsabilidades
- ✅ API RESTful
- ✅ Validación en múltiples niveles
- ✅ Interfaz responsive

---

## 📚 DOCUMENTACIÓN

### 🚀 Comienza aquí
- **[INSTALACION_RAPIDA.md](INSTALACION_RAPIDA.md)** ⚡
  - Los 3 comandos para empezar
  - 5 minutos máximo

### 📖 Guía completa
- **[README.md](README.md)** 📋
  - Stack tecnológico recomendado
  - Estructura del proyecto
  - Modelo de datos
  - Endpoints de API
  - Instrucciones detalladas
  - Validación completa

### 💻 Entender el código
- **[GUIA_CODIGO.md](GUIA_CODIGO.md)** 📚
  - Flujo de datos completo
  - Explicación de cada capa
  - Ejemplos de código real
  - Beneficios de la arquitectura

### 🧪 Probar la API
- **[EJEMPLOS_PRUEBA.md](EJEMPLOS_PRUEBA.md)** 🔍
  - Ejemplos con curl
  - Importar en Postman
  - Casos de prueba
  - Validaciones esperadas

### 🏗️ Estructura del proyecto
- **[ESTRUCTURA.md](ESTRUCTURA.md)** 📂
  - Árbol de carpetas
  - Descripción de cada archivo
  - Flujo de datos visual
  - Puntos de prueba

### ⚡ Referencia rápida
- **[REFERENCIA_RAPIDA.md](REFERENCIA_RAPIDA.md)** 🎯
  - Resumen de todo
  - Comandos principales
  - FAQ

---

## 🚀 INICIO RÁPIDO

```bash
# 1. Abrir terminal en backend
cd personas-app/backend

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor
npm start
```

Luego: http://localhost:3000

---

## 📋 FUNCIONALIDADES

### 1. Cargar Persona
- Formulario con validación
- Campos: Nombre, Apellido, Edad, Email
- Todos obligatorios

### 2. Listar Personas
- Tabla ordenada alfabéticamente
- Opciones de editar y eliminar
- Muestra total de registros

### 3. Editar Persona
- Modal para actualizar datos
- Mismas validaciones que crear

### 4. Eliminar Persona
- Confirmación previa
- Actualización automática

---

## ✅ VALIDACIONES

```javascript
// Ejemplo: Crear una persona

POST /api/personas
{
  "nombre": "Juan",           // Obligatorio, texto
  "apellido": "Pérez",        // Obligatorio, texto
  "edad": 30,                 // Obligatorio, número > 0
  "email": "juan@example.com" // Obligatorio, email válido
}
```

**Validación en 3 niveles:**
1. ✅ Frontend (UX)
2. ✅ Middleware (Entrada)
3. ✅ Modelo (Negocio)

---

## 🏗️ ARQUITECTURA

```
┌─────────────────────┐
│ CAPA 1: FRONTEND    │  HTML, CSS, JavaScript
│ (Presentación)      │  → index.html, app.js
└──────────┬──────────┘
           ↕ HTTP
┌──────────┴──────────┐
│ CAPA 2: BACKEND     │  Node.js, Express
│ (Lógica Negocio)    │  → server.js, controllers
└──────────┬──────────┘
           ↕ SQL
┌──────────┴──────────┐
│ CAPA 3: BD          │  SQLite
│ (Persistencia)      │  → personas.db
└─────────────────────┘
```

---

## 🗄️ BASE DE DATOS

**Tabla: `personas`**

| Campo | Tipo | Restricción |
|-------|------|------------|
| id | INTEGER | PK, AUTO |
| nombre | TEXT | NOT NULL |
| apellido | TEXT | NOT NULL |
| edad | INTEGER | NOT NULL, > 0 |
| email | TEXT | NOT NULL, válido |

**Ordenamiento:** Por apellido ASC, luego nombre ASC

---

## 🔌 API ENDPOINTS

```
GET    /api/personas          → Listar todas (ordenadas)
GET    /api/personas/:id      → Obtener una
POST   /api/personas          → Crear
PUT    /api/personas/:id      → Actualizar
DELETE /api/personas/:id      → Eliminar
```

Respuestas: JSON con `{"exito": true/false, "datos": {...}}`

---

## 📁 ESTRUCTURA CARPETAS

```
personas-app/
├── frontend/
│   ├── index.html        ← HTML estructura
│   ├── styles.css        ← CSS estilos
│   └── app.js            ← JavaScript lógica
├── backend/
│   ├── server.js         ← Servidor Express
│   ├── package.json      ← Dependencias
│   ├── routes/           ← Endpoints
│   ├── controllers/      ← Procesar requests
│   ├── models/           ← Lógica negocio
│   ├── middleware/       ← Validación
│   └── db/               ← Acceso datos
├── database/
│   ├── schema.sql        ← Script creación
│   └── personas.db       ← BD (generada)
└── [Documentación]
```

---

## 🛠️ STACK TECNOLÓGICO

| Componente | Tecnología | Por qué |
|-----------|-----------|---------|
| Frontend | HTML5/CSS/JS | Simple, rápido, sin dependencias |
| Backend | Node.js + Express | Fácil de configurar, JavaScript |
| BD | SQLite | Ligero, sin servidor, perfecto local |

---

## 💾 REQUISITOS

- ✅ Node.js 14+ ([descargar](https://nodejs.org/))
- ✅ npm (incluido con Node.js)
- ✅ Navegador web moderno

---

## 🎓 QUÉ APRENDERÁS

✓ Arquitectura de tres capas
✓ API RESTful
✓ Validación de datos
✓ Base de datos SQL
✓ JavaScript moderno
✓ Express.js
✓ Separación de responsabilidades

---

## 🔒 SEGURIDAD

- ✅ Validación en cliente y servidor
- ✅ Queries SQL parametrizadas
- ✅ CORS habilitado
- ✅ Manejo de errores
- ✅ Prevención SQL injection

---

## 📈 CARACTERÍSTICAS

✨ **Interfaz moderna y responsive**
✨ **Base de datos persistente**
✨ **Validación automática**
✨ **Tabla ordenada alfabéticamente**
✨ **Edición en modal**
✨ **Confirmación antes de eliminar**
✨ **Mensajes de feedback**
✨ **Código limpio y documentado**

---

## 🧪 TESTING

```bash
# Probar manualmente
1. Abrir http://localhost:3000
2. Cargar persona
3. Listar personas
4. Editar una persona
5. Eliminar una persona
```

O usar curl/Postman (ver EJEMPLOS_PRUEBA.md)

---

## 📝 CASOS DE USO

### ✅ Empleador quiere categorizar empleados
### ✅ Escuela quiere gestionar estudiantes
### ✅ Consultorio quiere pacientes
### ✅ Cualquier gestión de contactos

---

## 🌟 PUNTOS DESTACADOS

✅ **Separación clara:** Cada capa con responsabilidad específica
✅ **Escalable:** Fácil de agregar nuevas funcionalidades
✅ **Maintable:** Código limpio y documentado
✅ **Ready to use:** Copia y pega en tu proyecto
✅ **Educational:** Perfecto para aprender

---

## 📞 DUDAS FRECUENTES

**¿Dónde está la documentación?**
→ En los archivos `.md` en la raíz del proyecto

**¿Cómo inicio?**
→ Ver INSTALACION_RAPIDA.md (5 minutos)

**¿Cómo pruebo la API?**
→ Ver EJEMPLOS_PRUEBA.md

**¿Cómo entiendo el código?**
→ Ver GUIA_CODIGO.md

**¿Dónde está todo?**
→ Ver ESTRUCTURA.md

---

## 🎯 PRÓXIMOS PASOS

1. Lee [INSTALACION_RAPIDA.md](INSTALACION_RAPIDA.md)
2. Ejecuta el proyecto
3. Prueba todas las funcionalidades
4. Lee [GUIA_CODIGO.md](GUIA_CODIGO.md) para entender
5. Experimenta modificando el código

---

## 📎 ÍNDICE COMPLETO

| Documento | Descripción |
|-----------|------------|
| **INSTALACION_RAPIDA.md** | ⚡ 3 pasos, 5 min |
| **README.md** | 📖 Guía oficial completa |
| **GUIA_CODIGO.md** | 💻 Explicación técnica |
| **EJEMPLOS_PRUEBA.md** | 🧪 Cómo probar API |
| **ESTRUCTURA.md** | 🏗️ Árbol y descripción |
| **REFERENCIA_RAPIDA.md** | 🎯 Resumen rápido |
| **INDICE.md** | 📍 Este archivo |

---

## ✨ ENTREGA COMPLETADA

✅ Propuesta de stack tecnológico
✅ Estructura del proyecto documentada
✅ Modelo de datos diseñado
✅ Endpoints de API definidos
✅ Script de creación de BD
✅ Código ejemplo para cada capa
✅ Instrucciones para ejecutar localmente
✅ Documentación completa y detallada

---

## 🚀 ¡LISTO PARA USAR!

```bash
# Copiar carpeta
# Ejecutar npm install
# npm start
# Abrir http://localhost:3000
# ¡A disfrutar!
```

---

**Hecho con ❤️ para aprender arquitectura de tres capas**

---
