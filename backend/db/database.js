// Capa de Acceso a Datos: Configuración de conexión a SQLite
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

// Ruta de la base de datos
const dbPath = path.join(__dirname, '../../database/personas.db');

// Crear conexión a la base de datos
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error al conectar a la base de datos:', err.message);
  } else {
    console.log('✓ Conectado a la base de datos SQLite');
    initializeDatabase();
  }
});

// Habilitar foreign keys
db.run('PRAGMA foreign_keys = ON');

// Función para inicializar la base de datos
function initializeDatabase() {
  const schemaPath = path.join(__dirname, '../../database/schema.sql');
  
  // Verificar si la tabla ya existe
  db.get(
    "SELECT name FROM sqlite_master WHERE type='table' AND name='personas'",
    (err, row) => {
      if (err) {
        console.error('Error al verificar tablas:', err);
        return;
      }
      
      // Si la tabla no existe, crear la estructura
      if (!row) {
        const schema = fs.readFileSync(schemaPath, 'utf8');
        db.exec(schema, (err) => {
          if (err) {
            console.error('Error al crear tablas:', err);
          } else {
            console.log('✓ Tablas creadas correctamente');
          }
        });
      }
    }
  );
}

// Exportar métodos para interactuar con la base de datos
module.exports = {
  // Obtener todos los registros
  getAll: function(callback) {
    const sql = 'SELECT * FROM personas ORDER BY apellido ASC, nombre ASC';
    db.all(sql, [], callback);
  },

  // Obtener un registro por ID
  getById: function(id, callback) {
    const sql = 'SELECT * FROM personas WHERE id = ?';
    db.get(sql, [id], callback);
  },

  // Crear un nuevo registro
  create: function(persona, callback) {
    const { nombre, apellido, edad, email } = persona;
    const sql = 'INSERT INTO personas (nombre, apellido, edad, email) VALUES (?, ?, ?, ?)';
    db.run(sql, [nombre, apellido, edad, email], function(err) {
      if (err) {
        callback(err, null);
      } else {
        callback(null, { id: this.lastID, ...persona });
      }
    });
  },

  // Actualizar un registro
  update: function(id, persona, callback) {
    const { nombre, apellido, edad, email } = persona;
    const sql = 'UPDATE personas SET nombre = ?, apellido = ?, edad = ?, email = ? WHERE id = ?';
    db.run(sql, [nombre, apellido, edad, email, id], function(err) {
      if (err) {
        callback(err, null);
      } else {
        callback(null, { id, ...persona });
      }
    });
  },

  // Eliminar un registro
  delete: function(id, callback) {
    const sql = 'DELETE FROM personas WHERE id = ?';
    db.run(sql, [id], callback);
  },

  // Obtener la conexión (para queries personalizadas si es necesario)
  getConnection: function() {
    return db;
  }
};
