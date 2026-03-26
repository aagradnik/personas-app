-- Script de creación de base de datos para la aplicación de gestión de personas

DROP TABLE IF EXISTS personas;

CREATE TABLE personas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    apellido TEXT NOT NULL,
    edad INTEGER NOT NULL,
    email TEXT NOT NULL,
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Índices para optimizar búsquedas
CREATE INDEX idx_apellido ON personas(apellido);
CREATE INDEX idx_nombre ON personas(nombre);
