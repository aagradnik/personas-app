// Rutas: Definición de endpoints de la API
const express = require('express');
const router = express.Router();
const PersonasController = require('../controllers/personasController');
const { validarCamposRequeridos, validarFormato } = require('../middleware/validation');

/**
 * GET /api/personas - Obtener todas las personas
 */
router.get('/', PersonasController.getAllPersonas);

/**
 * GET /api/personas/:id - Obtener una persona por ID
 */
router.get('/:id', PersonasController.getPersonaById);

/**
 * POST /api/personas - Crear una nueva persona
 * Validaciones: campos requeridos, formato de datos
 */
router.post('/', 
  validarCamposRequeridos, 
  validarFormato, 
  PersonasController.createPersona
);

/**
 * PUT /api/personas/:id - Actualizar una persona
 * Validaciones: campos requeridos, formato de datos
 */
router.put('/:id', 
  validarCamposRequeridos, 
  validarFormato, 
  PersonasController.updatePersona
);

/**
 * DELETE /api/personas/:id - Eliminar una persona
 */
router.delete('/:id', PersonasController.deletePersona);

module.exports = router;
