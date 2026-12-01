// src/app.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const connectDB = require('./config/db');
const cursoRoutes = require('./routes/cursoRoutes');

const app = express();

// Conectar a la base de datos
connectDB();

// Middleware
app.use(cors());              // permite que el Front-End (index.html) consuma la API
app.use(bodyParser.json());

// Rutas
app.use('/api', cursoRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
