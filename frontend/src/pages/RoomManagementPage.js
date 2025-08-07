// src/pages/RoomManagementPage.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const RoomManagementPage = () => {
  const { auth } = useContext(AuthContext);
  const [rooms, setRooms] = useState([]);
  const [newRoom, setNewRoom] = useState({
    nombre: '',
    capacidad: '',
    ubicacion: '',
    estado: true,
  });

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/rooms', {
          headers: { Authorization: `Bearer ${auth.token}` },
        });
        setRooms(response.data);
      } catch (error) {
        console.error('Error al obtener las salas:', error);
      }
    };

    if (auth.isAuthenticated && auth.user.rol === 'Admin') {
      fetchRooms();
    }
  }, [auth.isAuthenticated, auth.token, auth.user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewRoom({ ...newRoom, [name]: value });
  };

  const handleAddRoom = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/rooms', newRoom, {
        headers: { Authorization: `Bearer ${auth.token}` },
      });
      // Recargar las salas después de agregar una nueva
      const response = await axios.get('http://localhost:5000/api/rooms', {
        headers: { Authorization: `Bearer ${auth.token}` },
      });
      setRooms(response.data);
      setNewRoom({ nombre: '', capacidad: '', ubicacion: '', estado: true });
    } catch (error) {
      console.error('Error al agregar la sala:', error);
    }
  };

  const handleDeleteRoom = async (roomId) => {
    try {
      await axios.delete(`http://localhost:5000/api/rooms/${roomId}`, {
        headers: { Authorization: `Bearer ${auth.token}` },
      });
      setRooms(rooms.filter(room => room.id !== roomId));
    } catch (error) {
      console.error('Error al eliminar la sala:', error);
    }
  };

  const handleEditRoom = async (roomId, updatedRoom) => {
    try {
      await axios.put(`http://localhost:5000/api/rooms/${roomId}`, updatedRoom, {
        headers: { Authorization: `Bearer ${auth.token}` },
      });
      const response = await axios.get('http://localhost:5000/api/rooms', {
        headers: { Authorization: `Bearer ${auth.token}` },
      });
      setRooms(response.data);
    } catch (error) {
      console.error('Error al actualizar la sala:', error);
    }
  };

  return (
    <div className="container">
      <h2>Gestión de Salas</h2>

      {/* Formulario para agregar una nueva sala */}
      <form onSubmit={handleAddRoom}>
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            name="nombre"
            placeholder="Nombre de la Sala"
            value={newRoom.nombre}
            onChange={handleInputChange}
          />
        </div>
        <div className="mb-3">
          <input
            type="number"
            className="form-control"
            name="capacidad"
            placeholder="Capacidad"
            value={newRoom.capacidad}
            onChange={handleInputChange}
          />
        </div>
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            name="ubicacion"
            placeholder="Ubicación"
            value={newRoom.ubicacion}
            onChange={handleInputChange}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Estado:</label>
          <select
            name="estado"
            className="form-select"
            value={newRoom.estado}
            onChange={handleInputChange}
          >
            <option value={true}>Activo</option>
            <option value={false}>Inactivo</option>
          </select>
        </div>
        <button type="submit" className="btn btn-success">
          Agregar Sala
        </button>
      </form>

      {/* Mostrar lista de salas */}
      <h3 className="mt-4">Lista de Salas</h3>
      <div className="row">
        {rooms.map((room) => (
          <div className="col-md-4" key={room.id}>
            <div className="card mb-3">
              <div className="card-body">
                <h5 className="card-title">{room.nombre}</h5>
                <p className="card-text">Capacidad: {room.capacidad}</p>
                <p className="card-text">Ubicación: {room.ubicacion}</p>
                <p className="card-text">
                  Estado: {room.estado ? 'Activo' : 'Inactivo'}
                </p>
                <button
                  className="btn btn-warning"
                  onClick={() =>
                    handleEditRoom(room.id, {
                      ...room,
                      estado: !room.estado,
                    })
                  }
                >
                  Cambiar Estado
                </button>
                <button
                  className="btn btn-danger ms-2"
                  onClick={() => handleDeleteRoom(room.id)}
                >
                  Eliminar Sala
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoomManagementPage;