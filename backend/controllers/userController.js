const User = require('../models/userModel');

// Obtener todos los usuarios (solo admins)
const getAllUsers = async (req, res) => {
  try {
    // Verificar si el usuario tiene rol de admin
    if (req.user.rol !== 'admin') {
      return res.status(403).json({ message: 'No tienes permisos para acceder a esta ruta' });
    }

    // Obtener todos los usuarios
    const users = await User.find();
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener los usuarios' });
  }
};

module.exports = { getAllUsers };
