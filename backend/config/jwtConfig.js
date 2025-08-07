require('dotenv').config();  // Cargar las variables de entorno desde el archivo .env

// Obtenemos la clave secreta y la expiración desde las variables de entorno
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRATION = process.env.JWT_EXPIRATION;

module.exports = {
  JWT_SECRET,
  JWT_EXPIRATION
};
