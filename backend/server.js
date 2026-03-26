// Servidor: Configuración principal de Express
const express = require('express');
const cors = require('cors');
const path = require('path');
const personasRoutes = require('./routes/personas');

// Crear aplicación Express
const app = express();
const PORT = 3000;

// ==================== MIDDLEWARE ====================
// Permitir CORS (para que el frontend pueda hacer requests)
app.use(cors());

// Middleware para parsear JSON
app.use(express.json());

// Middleware para parsear datos de formularios
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos del frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// ==================== RUTAS ====================
// Rutas de la API
app.use('/api/personas', personasRoutes);

// Ruta raíz - servir el archivo HTML principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    ruta: req.path,
    metodo: req.method
  });
});

// ==================== INICIAR SERVIDOR ====================
app.listen(PORT, () => {
  console.log('\n╔════════════════════════════════════════╗');
  console.log('║   SERVIDOR DE PERSONAS INICIADO        ║');
  console.log(`║   Puerto: ${PORT}                              ║`);
  console.log('║   URL: http://localhost:3000           ║');
  console.log('╚════════════════════════════════════════╝\n');
});
