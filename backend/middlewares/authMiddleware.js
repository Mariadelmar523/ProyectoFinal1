const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const { JWT_SECRET } = require('../config/jwtConfig');

// **Middleware de Autenticación (JWT)**
const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization'); // Buscar el token en los headers

  if (!token) {
    return res.status(401).json({ message: 'No se encontró el token, acceso denegado' });
  }

  try {
    // Verificar el token JWT
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;  // Agregar la información del usuario al objeto req
    next();  // Continuar con la siguiente función o ruta
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: 'Token no válido' });
  }
};

// **Middleware de Autorización (Rol de Admin)**
const adminMiddleware = (req, res, next) => {
  if (req.user.rol !== 'admin') {
    return res.status(403).json({ message: 'No tienes permisos para acceder a esta ruta' });
  }
  next();  // Continuar con la siguiente función o ruta
};

// **Middleware de Validación de Datos**
// Validación para la creación de una sala
const validateCreateRoom = [
  body('nombre').notEmpty().withMessage('El nombre de la sala es obligatorio'),
  body('capacidad').isInt({ gt: 0 }).withMessage('La capacidad debe ser un número mayor que 0'),
  body('estado').isIn(['activo', 'inactivo']).withMessage('El estado debe ser "activo" o "inactivo"'),
  body('ubicacion').notEmpty().withMessage('La ubicación es obligatoria'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();  // Continuar con la siguiente función o ruta
  }
];

// Validación para la creación de una reserva
const validateCreateReservation = [
  body('roomId').notEmpty().withMessage('El ID de la sala es obligatorio'),
  body('usuarioId').notEmpty().withMessage('El ID del usuario es obligatorio'),
  body('fechaInicio').isISO8601().withMessage('La fecha de inicio debe ser válida'),
  body('fechaFin').isISO8601().withMessage('La fecha de fin debe ser válida'),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();  // Continuar con la siguiente función o ruta
  }
];

// **Exportar todos los middlewares combinados**
module.exports = {
  authMiddleware,
  adminMiddleware,
  validateCreateRoom,
  validateCreateReservation,
};
