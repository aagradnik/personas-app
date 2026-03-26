# 🚀 REFERENCIA RÁPIDA

## ⚡ Inicio en 3 comandos

```bash
# 1. Ir a backend
cd personas-app/backend

# 2. Instalar
npm install

# 3. Ejecutar
npm start
```

→ Luego abre: **http://localhost:3000**

---

## 📋 MÁS DOCUMENTACIÓN

| Archivo | Contenido |
|---------|----------|
| [README.md](README.md) | 📖 Guía completa y oficial |
| [INSTALACION_RAPIDA.md](INSTALACION_RAPIDA.md) | ⚡ Setup en 5 minutos |
| [GUIA_CODIGO.md](GUIA_CODIGO.md) | 💻 Explicación de cada capa |
| [EJEMPLOS_PRUEBA.md](EJEMPLOS_PRUEBA.md) | 🧪 Ejemplos curl/Postman |
| [ESTRUCTURA.md](ESTRUCTURA.md) | 🏗️ Árbol completo y descripción |

---

## 🎯 FUNCIONALIDADES

✅ **Cargar Persona**
- Campos: Nombre, Apellido, Edad, Email
- Todas son obligatorias
- Validación automática

✅ **Listar Personas**
- Tabla ordenada alfabéticamente
- Opciones: Editar / Eliminar
- Muestra total de registros

✅ **Editar Persona**
- Modal con todos los campos
- Validación igual que al crear
- Actualiza en tiempo real

✅ **Eliminar Persona**
- Confirmación previa
- Refresca automáticamente

---

## 🔌 ENDPOINTS API

```
POST   /api/personas         → Crear
GET    /api/personas         → Listar todas (ordenadas alfabéticamente)
GET    /api/personas/:id     → Obtener una
PUT    /api/personas/:id     → Actualizar
DELETE /api/personas/:id     → Eliminar
```

---

## 🗄️ BASE DE DATOS

**Tabla:** `personas`

| Campo | Tipo |
|-------|------|
| id | INTEGER PRIMARY KEY |
| nombre | TEXT NOT NULL |
| apellido | TEXT NOT NULL |
| edad | INTEGER NOT NULL (> 0) |
| email | TEXT NOT NULL (válido) |
| fecha_creacion | DATETIME |

---

## 🏗️ ARQUITECTURA

```
┌─────────────────────┐
│     FRONTEND        │  HTML/CSS/JavaScript
│  (Presentación)     │
└──────────┬──────────┘
           │ HTTP
┌──────────┴──────────┐
│   BACKEND/API       │  Node.js + Express
│  (Lógica Negocio)   │
└──────────┬──────────┘
           │ SQL
┌──────────┴──────────┐
│   BASE DE DATOS     │  SQLite
│  (Persistencia)     │
└─────────────────────┘
```

---

## ✅ VALIDACIONES

### Edad
- ✓ Debe ser número
- ✓ Debe ser > 0

### Email
- ✓ Formato válido (usuario@dominio.com)

### Todos los campos
- ✓ Obligatorios
- ✓ No vacíos

---

## 📁 CARPETAS CLAVE

```
personas-app/
├── frontend/          → UI (HTML/CSS/JS)
├── backend/           → API (Express)
│   ├── routes/        → Endpoints
│   ├── controllers/    → Procesar requests
│   ├── models/        → Lógica negocio
│   ├── middleware/    → Validación
│   └── db/            → Acceso datos
└── database/          → BD (SQLite)
```

---

## 🔧 REQUISITOS

✓ Node.js 14+
✓ npm (incluido con Node.js)
✓ Navegador web moderno

---

## ❌ SOLUCIÓN DE PROBLEMAS

| Problema | Solución |
|----------|----------|
| "Cannot find module" | `npm install` |
| Puerto 3000 ocupado | Cambiar puerto o cerrar app |
| No carga datos | Verificar server está corriendo |
| Errores BD | Eliminar `database/personas.db` |

---

## 📊 CARACTERÍSTICAS DESTACADAS

- 🎨 Interfaz responsive y moderna
- ✅ Validación en múltiples niveles
- 📱 Funciona en desktop/tablet/mobile
- 🔒 Prevención de SQL injection
- ⚡ Base de datos ligera (SQLite)
- 📊 Ordenamiento automático
- 💾 Persistencia automática
- 🎯 Arquitectura clara y mantenible

---

## 📞 SOPORTE

Ver documentación en:
- `README.md` - Completo
- `GUIA_CODIGO.md` - Explicación técnica
- `EJEMPLOS_PRUEBA.md` - Cómo probar

---

**¿Necesitas ayuda? Consulta los archivos de documentación. 📚**
