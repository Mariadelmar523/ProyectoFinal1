// Requerir librerías necesarias
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const morgan = require('morgan');
const { connectDB } = require('./config/db');

// Inicializar express y cargar las variables de entorno
dotenv.config();
const app = express();

// Conectar a la base de datos (MongoDB)
connectDB();

// Middleware para permitir solicitudes de cualquier origen (CORS)
app.use(cors());

// Middleware para parsear JSON en las solicitudes entrantes
app.use(express.json());

// Middleware para registro de logs HTTP en la consola
app.use(morgan('dev'));

// Configuración de rutas
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const roomRoutes = require('./routes/roomRoutes');
const reservationRoutes = require('./routes/reservationRoutes');

// Usar las rutas en el servidor
app.use('/api/auth', authRoutes);
app.use('/api/usuarios', userRoutes);
app.use('/api/salas', roomRoutes);
app.use('/api/reservas', reservationRoutes);

// Configuración de la carpeta pública para servir archivos estáticos (si tienes frontend)
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'client', 'build')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'client', 'build', 'index.html'));
  });
}

// Ruta de prueba (puedes eliminarla después)
app.get('/', (req, res) => {
  res.send('API Backend funcionando');
});

// Manejo de errores de rutas no encontradas
app.use((req, res, next) => {
  const error = new Error('Ruta no encontrada');
  error.status = 404;
  next(error);
});

// Manejo de errores generales
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    message: err.message || 'Error interno del servidor',
    stack: process.env.NODE_ENV === 'production' ? null : err.stack
  });
});

// Puerto del servidor
const PORT = process.env.PORT || 5000;

// Arrancar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
