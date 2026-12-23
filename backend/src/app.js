require('dotenv').config(); // Carga las variables del archivo .env
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const rescateRoutes = require('./routes/rescateRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json()); // Permite leer el JSON que envías desde Postman

// Conectar a MongoDB
connectDB();

// Ruta de prueba
app.get('/', (req, res) => {
  res.status(200).json({ mensaje: 'API Sistema de Control de Rescate funcionando' });
});

// Conectar las rutas CRUD en /rescates
app.use('/rescates', rescateRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});