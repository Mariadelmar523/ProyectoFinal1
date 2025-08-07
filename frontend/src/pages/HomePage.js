// src/pages/HomePage.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/rooms');
        setRooms(response.data);
      } catch (error) {
        console.error('Error al obtener las salas:', error);
      }
    };

    fetchRooms();
  }, []);

  return (
    <div className="container">
      <h2>Salas Disponibles</h2>
      <div className="row">
        {rooms.map((room) => (
          <div className="col-md-4" key={room.id}>
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">{room.nombre}</h5>
                <p className="card-text">Capacidad: {room.capacidad}</p>
                <p className="card-text">Ubicación: {room.ubicacion}</p>
                <p className="card-text">Estado: {room.estado ? 'Activo' : 'Inactivo'}</p>
                <Link to={`/reservar/${room.id}`} className="btn btn-primary">
                  Reservar
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
