const mongoose = require('mongoose');

// Definición del esquema de Sala
const roomSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      unique: true,
    },
    capacidad: {
      type: Number,
      required: true,
      min: 1,
    },
    estado: {
      type: String,
      enum: ['activo', 'inactivo'],
      default: 'activo',
    },
    ubicacion: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Modelo de Sala
const Room = mongoose.model('Room', roomSchema);

module.exports = Room;
