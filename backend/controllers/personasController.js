// Controlador: Maneja las solicitudes HTTP para Personas
const PersonasModel = require('../models/personasModel');

class PersonasController {
  /**
   * GET /api/personas - Obtener todas las personas
   */
  static getAllPersonas(req, res) {
    PersonasModel.getAllPersonas((err, personas) => {
      if (err) {
        return res.status(500).json({
          error: 'Error al obtener personas',
          detalle: err.message
        });
      }

      res.status(200).json({
        exito: true,
        cantidad: personas.length,
        datos: personas
      });
    });
  }

  /**
   * GET /api/personas/:id - Obtener una persona por ID
   */
  static getPersonaById(req, res) {
    const { id } = req.params;

    PersonasModel.getPersonaById(id, (err, persona) => {
      if (err) {
        return res.status(404).json({
          error: 'Persona no encontrada'
        });
      }

      res.status(200).json({
        exito: true,
        datos: persona
      });
    });
  }

  /**
   * POST /api/personas - Crear una nueva persona
   */
  static createPersona(req, res) {
    const personaData = {
      nombre: req.body.nombre,
      apellido: req.body.apellido,
      edad: req.body.edad,
      email: req.body.email
    };

    PersonasModel.createPersona(personaData, (err, persona) => {
      if (err) {
        return res.status(400).json({
          error: 'Error al crear la persona',
          detalle: err.message || err
        });
      }

      res.status(201).json({
        exito: true,
        mensaje: 'Persona creada correctamente',
        datos: persona
      });
    });
  }

  /**
   * PUT /api/personas/:id - Actualizar una persona
   */
  static updatePersona(req, res) {
    const { id } = req.params;
    const personaData = {
      nombre: req.body.nombre,
      apellido: req.body.apellido,
      edad: req.body.edad,
      email: req.body.email
    };

    PersonasModel.updatePersona(id, personaData, (err, persona) => {
      if (err) {
        return res.status(400).json({
          error: 'Error al actualizar la persona',
          detalle: err.message || err
        });
      }

      res.status(200).json({
        exito: true,
        mensaje: 'Persona actualizada correctamente',
        datos: persona
      });
    });
  }

  /**
   * DELETE /api/personas/:id - Eliminar una persona
   */
  static deletePersona(req, res) {
    const { id } = req.params;

    PersonasModel.deletePersona(id, (err, result) => {
      if (err) {
        return res.status(500).json({
          error: 'Error al eliminar la persona',
          detalle: err.message || err
        });
      }

      res.status(200).json({
        exito: true,
        mensaje: 'Persona eliminada correctamente'
      });
    });
  }
}

module.exports = PersonasController;
