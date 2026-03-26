// Middleware: Validación de datos de entrada

// Validar que los campos requeridos estén presentes
function validarCamposRequeridos(req, res, next) {
  const { nombre, apellido, edad, email } = req.body;

  if (!nombre || !apellido || edad === undefined || !email) {
    return res.status(400).json({
      error: 'Todos los campos son obligatorios: nombre, apellido, edad, email',
      campos_requeridos: ['nombre', 'apellido', 'edad', 'email']
    });
  }

  next();
}

// Validar el formato de datos
function validarFormato(req, res, next) {
  const { nombre, apellido, edad, email } = req.body;

  // Validar que nombre y apellido sean strings no vacíos
  if (typeof nombre !== 'string' || nombre.trim() === '') {
    return res.status(400).json({
      error: 'El nombre debe ser un texto no vacío'
    });
  }

  if (typeof apellido !== 'string' || apellido.trim() === '') {
    return res.status(400).json({
      error: 'El apellido debe ser un texto no vacío'
    });
  }

  // Validar que la edad sea un número
  const edadNum = parseInt(edad, 10);
  if (isNaN(edadNum)) {
    return res.status(400).json({
      error: 'La edad debe ser un número'
    });
  }

  // Validar que la edad esté entre 0 y 99
  if (edadNum < 0 || edadNum > 99) {
    return res.status(400).json({
      error: 'La edad debe estar entre 0 y 99'
    });
  }

  // Validar formato de email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      error: 'El email debe tener un formato válido (ejemplo: usuario@dominio.com)'
    });
  }

  // Actualizar body con valores limpios
  req.body.nombre = nombre.trim();
  req.body.apellido = apellido.trim();
  req.body.edad = edadNum;
  req.body.email = email.trim();

  next();
}

module.exports = {
  validarCamposRequeridos,
  validarFormato
};
