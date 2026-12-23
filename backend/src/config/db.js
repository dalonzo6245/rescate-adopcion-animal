const mongoose = require('mongoose');

// Función asíncrona porque conectarse a una base de datos toma un momento
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB conectado correctamente');
  } catch (error) {
    console.error('Error al conectar a MongoDB:', error.message);
    process.exit(1); // Detiene el servidor si no hay base de datos
  }
};

module.exports = connectDB;