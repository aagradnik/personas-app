# ⚡ INSTALACIÓN RÁPIDA (5 minutos)

## Requisito ÚNICO
- **Node.js** ([descargar](https://nodejs.org/)) - Elige la versión LTS (recomendada)

## 3 pasos para ejecutar

### 1️⃣ Abrir terminal en la carpeta del backend
```
cd personas-app/backend
```

### 2️⃣ Instalar dependencias
```
npm install
```

Esto descargará:
- Express (servidor)
- CORS (comunicación frontend-backend)
- SQLite3 (base de datos)

### 3️⃣ Iniciar servidor
```
npm start
```

Verá:
```
╔════════════════════════════════════════╗
║   SERVIDOR DE PERSONAS INICIADO        ║
║   Puerto: 3000                         ║
║   URL: http://localhost:3000           ║
╚════════════════════════════════════════╝

✓ Conectado a la base de datos SQLite
✓ Tablas creadas correctamente
```

### ✅ Abrir en navegador
```
http://localhost:3000
```

---

## 🎯 ¡Listo! Ahora puede:

- ➕ **Cargar Persona** → Completar formulario y guardar
- 📋 **Listar Personas** → Ver tabla ordenada alfabéticamente
- ✏️ **Editar** → Cambiar datos de persona
- 🗑️ **Eliminar** → Borrar registro

---

## ❓ Si algo no funciona

| Problema | Solución |
|----------|----------|
| "Cannot find module" | Ejecutar `npm install` |
| Puerto 3000 en uso | Cambiar puerto en `backend/server.js` línea 22 |
| No abre en navegador | Ir a `http://localhost:3000` manualmente |
| Errores en consola (F12) | Verificar que servidor está corriendo |

---

## 📚 Documentación completa
Ver [README.md](README.md) para detalles técnicos y endpoints de la API.

---

**¡Disfruta desarrollando! 🚀**
