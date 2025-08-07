const mongoose = require('mongoose');
require('dotenv').config();  // Para cargar las variables de entorno desde el archivo .env

// Función para conectar a la base de datos
const connectDB = async () => {
  try {
    // URL de conexión a MongoDB
    const dbURI = process.env.MONGO_URI;  // Usamos la URL de conexión desde las variables de entorno

    // Conectar a la base de datos
    await mongoose.connect(dbURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Conectado a la base de datos MongoDB');
  } catch (error) {
    console.error('Error al conectar a la base de datos:', error);
    process.exit(1);  // Salir del proceso si no se puede conectar
  }
};

module.exports = connectDB;
