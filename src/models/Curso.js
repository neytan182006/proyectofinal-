// src/models/Curso.js
const mongoose = require('mongoose');

const CursoSchema = new mongoose.Schema({

  codigo: { type: String, required: true, unique: true },
  nombre: { type: String, required: true },
  descripcion: { type: String },
  profesor: { type: String },
  creditos: { type: Number, min: 1 },
  cupo: { type: Number, min: 0 },
  modalidad: { type: String, enum: ['Presencial', 'Virtual', 'Híbrida'] },
  estado: { type: String, enum: ['Abierto', 'Cerrado'], default: 'Abierto' }

}, { collection: 'Cursos', versionKey: false }); // Especificar el nombre de la colección

module.exports = mongoose.model('Curso', CursoSchema);
