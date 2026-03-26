// Modelo: Lógica de negocio para Personas
const db = require('../db/database');

class PersonasModel {
  /**
   * Obtener todas las personas
   */
  static getAllPersonas(callback) {
    db.getAll((err, rows) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, rows || []);
      }
    });
  }

  /**
   * Obtener una persona por ID
   */
  static getPersonaById(id, callback) {
    db.getById(id, (err, row) => {
      if (err) {
        callback(err, null);
      } else if (!row) {
        callback({ message: 'Persona no encontrada' }, null);
      } else {
        callback(null, row);
      }
    });
  }

  /**
   * Crear una nueva persona
   */
  static createPersona(personaData, callback) {
    // Validaciones de negocio
    if (!personaData.nombre || !personaData.apellido || !personaData.edad || !personaData.email) {
      return callback({ message: 'Todos los campos son obligatorios' }, null);
    }

    // Validar que la edad esté entre 0 y 99
    if (personaData.edad < 0 || personaData.edad > 99) {
      return callback({ message: 'La edad debe estar entre 0 y 99' }, null);
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(personaData.email)) {
      return callback({ message: 'Formato de email inválido' }, null);
    }

    db.create(personaData, (err, result) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, result);
      }
    });
  }

  /**
   * Actualizar una persona
   */
  static updatePersona(id, personaData, callback) {
    // Validaciones de negocio
    if (!personaData.nombre || !personaData.apellido || !personaData.edad || !personaData.email) {
      return callback({ message: 'Todos los campos son obligatorios' }, null);
    }

    if (personaData.edad < 0 || personaData.edad > 99) {
      return callback({ message: 'La edad debe estar entre 0 y 99' }, null);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(personaData.email)) {
      return callback({ message: 'Formato de email inválido' }, null);
    }

    db.update(id, personaData, (err, result) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, result);
      }
    });
  }

  /**
   * Eliminar una persona
   */
  static deletePersona(id, callback) {
    db.delete(id, (err) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, { message: 'Persona eliminada correctamente' });
      }
    });
  }
}

module.exports = PersonasModel;
