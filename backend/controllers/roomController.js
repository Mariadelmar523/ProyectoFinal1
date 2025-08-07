const Room = require('../models/roomModel');

// Obtener todas las salas
const getAllRooms = async (req, res) => {
  try {
    const rooms = await Room.find();
    res.json(rooms);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener las salas' });
  }
};

// Crear una nueva sala
const createRoom = async (req, res) => {
  const { nombre, capacidad, estado, ubicacion } = req.body;

  try {
    // Verificar si el nombre de la sala ya está registrado
    const existingRoom = await Room.findOne({ nombre });
    if (existingRoom) {
      return res.status(400).json({ message: 'Ya existe una sala con ese nombre' });
    }

    const newRoom = new Room({ nombre, capacidad, estado, ubicacion });
    await newRoom.save();
    res.status(201).json({ message: 'Sala creada exitosamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al crear la sala' });
  }
};

// Eliminar una sala
const deleteRoom = async (req, res) => {
  const { roomId } = req.params;

  try {
    await Room.findByIdAndDelete(roomId);
    res.json({ message: 'Sala eliminada exitosamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al eliminar la sala' });
  }
};

module.exports = { getAllRooms, createRoom, deleteRoom };
