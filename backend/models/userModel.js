const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/jwtConfig');

// Definición del esquema de Usuario
const userSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
    },
    correo: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    rol: {
      type: String,
      enum: ['admin', 'usuario'],
      default: 'usuario',
    },
    password: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Encriptar la contraseña antes de guardar al usuario
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  try {
    this.password = await bcrypt.hash(this.password, 10);
    next();
  } catch (error) {
    next(error);
  }
});

// Método para comparar la contraseña ingresada con la encriptada en la base de datos
userSchema.methods.comparePassword = function (password) {
  return bcrypt.compare(password, this.password);
};

// Método para generar un token JWT para el usuario
userSchema.methods.generateAuthToken = function () {
  const token = jwt.sign(
    { id: this._id, nombre: this.nombre, rol: this.rol },
    JWT_SECRET,
    { expiresIn: '1h' }
  );
  return token;
};

// Modelo de Usuario
const User = mongoose.model('User', userSchema);

module.exports = User;
