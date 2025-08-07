const bcrypt = require('bcryptjs');

// Función para encriptar una contraseña
const hashPassword = async (password) => {
  try {
    const salt = await bcrypt.genSalt(10); // Generar un salt con 10 rondas de salting
    const hashedPassword = await bcrypt.hash(password, salt); // Encriptar la contraseña
    return hashedPassword; // Devuelve la contraseña encriptada
  } catch (error) {
    throw new Error('Error al encriptar la contraseña');
  }
};

// Función para comparar una contraseña ingresada con la encriptada en la base de datos
const comparePassword = async (password, hashedPassword) => {
  try {
    const isMatch = await bcrypt.compare(password, hashedPassword); // Compara la contraseña
    return isMatch; // Retorna un booleano (true si las contraseñas coinciden, false si no)
  } catch (error) {
    throw new Error('Error al comparar las contraseñas');
  }
};

module.exports = { hashPassword, comparePassword };
