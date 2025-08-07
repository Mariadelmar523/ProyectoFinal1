const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const { JWT_SECRET, JWT_EXPIRATION } = require('../config/jwtConfig');

// Registro de un nuevo usuario
const registerUser = async (req, res) => {
  const { nombre, correo, contraseña, rol } = req.body;

  try {
    // Verificar si el correo ya está registrado
    const existingUser = await User.findOne({ correo });
    if (existingUser) {
      return res.status(400).json({ message: 'El correo electrónico ya está registrado' });
    }

    // Encriptar la contraseña
    const hashedPassword = await bcrypt.hash(contraseña, 10);

    // Crear un nuevo usuario
    const newUser = new User({
      nombre,
      correo,
      contraseña: hashedPassword,
      rol
    });

    // Guardar el usuario en la base de datos
    await newUser.save();

    res.status(201).json({ message: 'Usuario registrado con éxito' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

// Login de un usuario
const loginUser = async (req, res) => {
  const { correo, contraseña } = req.body;

  try {
    // Verificar si el usuario existe
    const user = await User.findOne({ correo });
    if (!user) {
      return res.status(400).json({ message: 'Usuario o contraseña incorrectos' });
    }

    // Comparar la contraseña con la almacenada
    const isMatch = await bcrypt.compare(contraseña, user.contraseña);
    if (!isMatch) {
      return res.status(400).json({ message: 'Usuario o contraseña incorrectos' });
    }

    // Crear el token JWT
    const token = jwt.sign({ userId: user._id, rol: user.rol }, JWT_SECRET, { expiresIn: JWT_EXPIRATION });

    // Devolver el token y los detalles del usuario
    res.json({ token, usuario: { nombre: user.nombre, correo: user.correo, rol: user.rol } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

module.exports = { registerUser, loginUser };
