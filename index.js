const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Rutas
const productoRoutes = require('./routes/producto.routes');
app.use('/api/productos', productoRoutes);

// Conexión MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log(' Conectado a MongoDB'))
  .catch(err => console.error(' Error de conexión:', err));

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(` Servidor en http://localhost:${PORT}`);
});
