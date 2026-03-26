# 🚀 COMIENZA AQUÍ

Bienvenido a la **Aplicación de Gestión de Personas** con arquitectura de tres capas.

---

## ⚡ 3 PASOS PARA EMPEZAR (5 minutos)

### Paso 1: Abrir terminal
```bash
cd personas-app/backend
```

### Paso 2: Instalar
```bash
npm install
```

### Paso 3: Ejecutar
```bash
npm start
```

**Verás:**
```
╔════════════════════════════════════════╗
║   SERVIDOR DE PERSONAS INICIADO        ║
║   Puerto: 3000                         ║
║   URL: http://localhost:3000           ║
╚════════════════════════════════════════╝
```

### ✅ Abre tu navegador
```
http://localhost:3000
```

---

## 📚 ¿CUÁL ES MI SIGUIENTE PASO?

### Si quiero...

**...empezar rápido**
→ [INSTALACION_RAPIDA.md](INSTALACION_RAPIDA.md) (2 min)

**...aprender la arquitectura**
→ [GUIA_CODIGO.md](GUIA_CODIGO.md) (15 min)

**...ver todos los documentos**
→ [INDICE.md](INDICE.md) (índice completo)

**...probar la API**
→ [EJEMPLOS_PRUEBA.md](EJEMPLOS_PRUEBA.md) (curl/Postman)

**...personalizar la app**
→ [CAMBIOS_RAPIDOS.md](CAMBIOS_RAPIDOS.md) (colores, títulos, etc.)

**...entender la estructura**
→ [ESTRUCTURA.md](ESTRUCTURA.md) (árbol de carpetas)

**...lectura ejecutiva**
→ [RESUMEN_EJECUTIVO.md](RESUMEN_EJECUTIVO.md) (visión general)

**...documentación oficial**
→ [README.md](README.md) (guía completa)

---

## ✨ ¿QUÉ HACE ESTA APLICACIÓN?

### 👥 Gestiona personas

1. **Cargar Persona** ➕
   - Formulario: Nombre, Apellido, Edad, Email
   - Todos obligatorios
   - Validación automática

2. **Listar Personas** 📋
   - Tabla con todos los registros
   - Ordenados alfabéticamente
   - Ver total de personas

3. **Editar Persona** ✏️
   - Cambia datos de una persona
   - Modal bonito
   - Validación igual

4. **Eliminar Persona** 🗑️
   - Confirmación previa
   - Actualización automática

---

## 🏗️ ¿CÓMO ESTÁ HECHA?

### 3 Capas separadas:

```
Frontend (HTML/CSS/JS)
    ↓ HTTP
Backend (Node.js/Express)
    ↓ SQL
Base de Datos (SQLite)
```

Cada capa tiene responsabilidad clara y específica.

---

## ❓ PREGUNTAS FRECUENTES

### ¿Necesito saber todo el código?
No. La app funciona sin cambios. Lee documentación según necesites.

### ¿Funciona sin internet?
Sí. Todo local en tu computadora.

### ¿Puedo usar con otros datos?
Sí. Es fácil agregar campos. Ver [CAMBIOS_RAPIDOS.md](CAMBIOS_RAPIDOS.md).

### ¿Puedo usarlo en producción?
Sí. Es profesional y escalable.

### ¿Qué pasa con los datos que cargo?
Se guardan en `database/personas.db`. Persisten entre restarts.

### ¿Cómo elimino todos los datos?
Elimina `database/personas.db` y reinicia servidor.

### ¿Puedo cambiar el puerto?
Sí. Edit `backend/server.js` línea 22.

### ¿Funciona en móvil?
Sí. Es responsive.

---

## 🔧 REQUISITOS

✅ **Node.js** (versión 14+)
✅ **npm** (incluido con Node.js)
✅ **Navegador** (Chrome, Firefox, etc.)

---

## 📁 ¿DÓNDE ESTÁ TODO?

```
personas-app/
├── frontend/           ← La interfaz (lo que ves)
├── backend/            ← El servidor (lo que procesa)
├── database/           ← Los datos (BD SQLite)
└── [Documentación]     ← 8 archivos .md
```

**Ubicación completa:**
```
c:\Users\Ariel Agradnik\Downloads\UPIA\personas-app\
```

---

## 💡 TIPS ÚTILES

1. **Mientras desarrollas**: Mantén terminal abierta con `npm start`
2. **Cambios en frontend**: Se actualizan al refrescar navegador
3. **Cambios en backend**: Reinicia servidor (Ctrl+C, npm start)
4. **Ver errores**: Abre consola del navegador (F12)
5. **Probar API**: Usa curl o Postman (ver EJEMPLOS_PRUEBA.md)

---

## 🎯 PRÓXIMAS ACCIONES

### Orden recomendado:

1. ✅ Ejecutar app (3 pasos arriba)
2. ✅ Crear una persona
3. ✅ Editar la persona
4. ✅ Ver listado ordenado
5. ✅ Eliminar la persona
6. ✅ Leer [GUIA_CODIGO.md](GUIA_CODIGO.md)
7. ✅ Personalizar con [CAMBIOS_RAPIDOS.md](CAMBIOS_RAPIDOS.md)

---

## 🚨 SI ALGO NO FUNCIONA

| Problema | Solución |
|----------|----------|
| No carga nada | ¿El servidor está corriendo? (`npm start`) |
| "Cannot find module" | Ejecutar `npm install` de nuevo |
| Puerto 3000 ocupado | Cambiar puerto en `server.js` |
| Errores en consola | Presionar F12 y ver Console |
| BD no guarda datos | Verifica permisos en carpeta |

---

## 📞 DOCUMENTACIÓN POR TEMA

### Quiero entender el código
→ [GUIA_CODIGO.md](GUIA_CODIGO.md)
→ [ESTRUCTURA.md](ESTRUCTURA.md)

### Quiero cambiar algo
→ [CAMBIOS_RAPIDOS.md](CAMBIOS_RAPIDOS.md)
→ [REFERENCIA_RAPIDA.md](REFERENCIA_RAPIDA.md)

### Quiero probar API
→ [EJEMPLOS_PRUEBA.md](EJEMPLOS_PRUEBA.md)

### Quiero saber todo
→ [README.md](README.md)

### Quiero el resumen
→ [RESUMEN_EJECUTIVO.md](RESUMEN_EJECUTIVO.md)

---

## 🌟 CARACTERÍSTICAS DESTACADAS

✨ **Interfaz moderna** - Bonita y fácil de usar
✨ **Validación completa** - En 3 niveles
✨ **Ordenamiento automático** - Alfabéticamente
✨ **Modal para editar** - Profesional
✨ **Responsive** - Desktop, tablet, móvil
✨ **BD persistente** - Los datos quedan guardados
✨ **Código limpio** - Fácil de leer y modificar
✨ **Bien documentado** - 8 guías incluidas

---

## 📊 RESUMEN RÁPIDO

| Aspecto | Detalles |
|--------|----------|
| **Funcionalidad** | CRUD personas |
| **Tech Stack** | Node + Express + SQLite |
| **Capas** | 3 (Frontend, Backend, DB) |
| **Endpoints** | 5 (GET, POST, PUT, DELETE) |
| **Validaciones** | Edad > 0, Email válido |
| **Interfaz** | Responsive |
| **Setup** | 3 comandos, 5 min |
| **Documentación** | 8 archivos completos |

---

## 🎓 APRENDIZAJES

✓ Arquitectura de 3 capas
✓ Separación de responsabilidades
✓ API REST
✓ Validación de datos
✓ Base de datos SQL
✓ Frontend vanilla JavaScript
✓ Manejo de errores

---

## 🚀 ¡LISTO!

Ya tienes todo lo necesario. Solo necesitas:

1. Ejecutar los 3 comandos
2. Abre el navegador
3. ¡Disfruta desarrollo!

---

## 📖 ÍNDICE DE DOCUMENTACIÓN

| Archivo | Tiempo | Propósito |
|---------|--------|----------|
| **INICIO.md** | 5 min | ← TÚ ESTÁS AQUÍ |
| INSTALACION_RAPIDA.md | 1 min | Pasos rápidos |
| REFERENCIA_RAPIDA.md | 2 min | Cheat sheet |
| CAMBIOS_RAPIDOS.md | 10 min | Personalizar |
| GUIA_CODIGO.md | 15 min | Entender código |
| EJEMPLOS_PRUEBA.md | 10 min | Probar API |
| ESTRUCTURA.md | 10 min | Detalles técnicos |
| RESUMEN_EJECUTIVO.md | 5 min | Visión ejecutiva |
| README.md | 20 min | Documentación oficial |

---

## ✅ VALIDACIÓN

La aplicación cumple 100% con los requisitos:

✅ Cargar persona (nombre, apellido, edad, email)
✅ Guarda en base de datos
✅ Listar personas
✅ Ordenadas alfabéticamente
✅ Arquitectura de 3 capas

---

**¡A CODEAR! 🚀**

```bash
cd personas-app/backend
npm install
npm start
```

---

**Cualquier duda: ve a la documentación.**
**¡Bienvenido al proyecto! 🎉**
