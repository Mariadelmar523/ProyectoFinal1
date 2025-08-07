// src/pages/ReservationPage.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const ReservationPage = () => {
  const { auth } = useContext(AuthContext);
  const [reservations, setReservations] = useState([]);
  const [newReservation, setNewReservation] = useState({
    salaId: '',
    fechaInicio: '',
    fechaFin: '',
  });
  const [rooms, setRooms] = useState([]);

  // Obtener las salas disponibles para la reserva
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

    fetchRooms();
  }, [auth.token]);

  // Obtener las reservas activas del usuario
  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/reservations', {
          headers: { Authorization: `Bearer ${auth.token}` },
        });
        setReservations(response.data);
      } catch (error) {
        console.error('Error al obtener las reservas:', error);
      }
    };

    if (auth.isAuthenticated) {
      fetchReservations();
    }
  }, [auth.isAuthenticated, auth.token]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewReservation({ ...newReservation, [name]: value });
  };

  const handleCreateReservation = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/reservations', newReservation, {
        headers: { Authorization: `Bearer ${auth.token}` },
      });
      setReservations([...reservations, response.data]);
      setNewReservation({ salaId: '', fechaInicio: '', fechaFin: '' });
    } catch (error) {
      console.error('Error al crear la reserva:', error);
    }
  };

  const handleCancelReservation = async (reservationId) => {
    try {
      await axios.delete(`http://localhost:5000/api/reservations/${reservationId}`, {
        headers: { Authorization: `Bearer ${auth.token}` },
      });
      setReservations(reservations.filter(reservation => reservation.id !== reservationId));
    } catch (error) {
      console.error('Error al cancelar la reserva:', error);
    }
  };

  return (
    <div className="container">
      <h2>Gestión de Reservas</h2>

      {/* Formulario para crear una nueva reserva */}
      <form onSubmit={handleCreateReservation}>
        <div className="mb-3">
          <select
            className="form-select"
            name="salaId"
            value={newReservation.salaId}
            onChange={handleInputChange}
          >
            <option value="">Selecciona una sala</option>
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.nombre} - {room.capacidad} personas
              </option>
            ))}
          </select>
        </div>
        <div className="mb-3">
          <input
            type="datetime-local"
            className="form-control"
            name="fechaInicio"
            value={newReservation.fechaInicio}
            onChange={handleInputChange}
          />
        </div>
        <div className="mb-3">
          <input
            type="datetime-local"
            className="form-control"
            name="fechaFin"
            value={newReservation.fechaFin}
            onChange={handleInputChange}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Crear Reserva
        </button>
      </form>

      {/* Mostrar las reservas activas del usuario */}
      <h3 className="mt-4">Mis Reservas</h3>
      <div className="row">
        {reservations.length > 0 ? (
          reservations.map((reservation) => (
            <div className="col-md-4" key={reservation.id}>
              <div className="card mb-3">
                <div className="card-body">
                  <h5 className="card-title">{reservation.room.nombre}</h5>
                  <p className="card-text">Fecha Inicio: {new Date(reservation.fechaInicio).toLocaleString()}</p>
                  <p className="card-text">Fecha Fin: {new Date(reservation.fechaFin).toLocaleString()}</p>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleCancelReservation(reservation.id)}
                  >
                    Cancelar Reserva
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No tienes reservas activas.</p>
        )}
      </div>
    </div>
  );
};

export default ReservationPage;
