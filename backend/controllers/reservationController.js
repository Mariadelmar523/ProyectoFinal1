const Reservation = require('../models/reservationModel');
const Room = require('../models/roomModel');

// Crear una nueva reserva
const createReservation = async (req, res) => {
  const { roomId, usuarioId, fechaInicio, fechaFin } = req.body;

  try {
    // Verificar si la sala existe
    const room = await Room.findById(roomId);
    if (!room) {
      return res.status(400).json({ message: 'Sala no encontrada' });
    }

    // Verificar si hay solapamientos en las reservas
    const overlappingReservation = await Reservation.findOne({
      roomId,
      $or: [
        { fechaInicio: { $lt: fechaFin }, fechaFin: { $gt: fechaInicio } },
        { fechaInicio: { $lt: fechaFin }, fechaFin: { $gt: fechaInicio } }
      ]
    });

    if (overlappingReservation) {
      return res.status(400).json({ message: 'La sala ya está reservada en este horario' });
    }

    // Crear la nueva reserva
    const newReservation = new Reservation({
      roomId,
      usuarioId,
      fechaInicio,
      fechaFin,
      estado: 'activo'
    });

    await newReservation.save();
    res.status(201).json({ message: 'Reserva realizada con éxito' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al realizar la reserva' });
  }
};

// Cancelar una reserva
const cancelReservation = async (req, res) => {
  const { reservationId } = req.params;

  try {
    const reservation = await Reservation.findById(reservationId);
    if (!reservation) {
      return res.status(404).json({ message: 'Reserva no encontrada' });
    }

    reservation.estado = 'cancelado';
    await reservation.save();
    res.json({ message: 'Reserva cancelada exitosamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al cancelar la reserva' });
  }
};

module.exports = { createReservation, cancelReservation };
