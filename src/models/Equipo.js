// src/models/Equipo.js
const mongoose = require('mongoose');

const EquipoSchema = new mongoose.Schema({

  _id: { type: Number },                                   // _id numérico, igual que en el Avance 1
  nombre: { type: String, required: true },
  categoriaId: { type: Number, required: true },           // referencia a categorias._id
  donanteId: { type: Number },                             // referencia a usuarios._id
  marca: { type: String },
  caracteristicas: { type: mongoose.Schema.Types.Mixed },  // esquema flexible: cambia según el tipo de equipo
  modalidad: { type: String, enum: ['Prestamo', 'Donacion'], default: 'Prestamo' },
  estado: { type: String, enum: ['Disponible', 'Prestado', 'En reparacion', 'Dado de baja'], default: 'Disponible' },
  fechaIngreso: { type: Date, default: Date.now }

}, { collection: 'equipos', versionKey: false }); // Especificar el nombre de la colección

module.exports = mongoose.model('Equipo', EquipoSchema);
