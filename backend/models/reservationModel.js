const mongoose = require('mongoose');

// Definición del esquema de Reserva
const reservationSchema = new mongoose.Schema(
  {
    salaId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Room',
      required: true,
    },
    usuarioId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    fechaInicio: {
      type: Date,
      required: true,
    },
    fechaFin: {
      type: Date,
      required: true,
    },
    estado: {
      type: String,
      enum: ['activo', 'cancelado'],
      default: 'activo',
    },
  },
  {
    timestamps: true,
  }
);

// Modelo de Reserva
const Reservation = mongoose.model('Reservation', reservationSchema);

module.exports = Reservation;
