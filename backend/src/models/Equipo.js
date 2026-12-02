const mongoose = require('mongoose');

const EquipoSchema = new mongoose.Schema({

  _id: { type: Number },
  nombre: { type: String, required: true },
  categoriaId: { type: Number, required: true },
  donanteId: { type: Number },
  marca: { type: String },
  caracteristicas: { type: mongoose.Schema.Types.Mixed },
  modalidad: { type: String, enum: ['Prestamo', 'Donacion'], default: 'Prestamo' },
  estado: { type: String, enum: ['Disponible', 'Prestado', 'En reparacion', 'Dado de baja'], default: 'Disponible' },
  fechaIngreso: { type: Date, default: Date.now }

}, { collection: 'equipos', versionKey: false });

module.exports = mongoose.model('Equipo', EquipoSchema);
