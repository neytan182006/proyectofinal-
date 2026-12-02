// src/services/equipoService.js
const Equipo = require('../models/Equipo');

class EquipoService {

  // Listar todos. Filtros opcionales: buscar (nombre o marca con $regex), estado y categoriaId
  async getEquipos({ buscar, estado, categoriaId }) {
    const filtro = {};
    if (buscar) {
      filtro.$or = [
        { nombre: { $regex: buscar, $options: 'i' } },
        { marca: { $regex: buscar, $options: 'i' } }
      ];
    }
    if (estado) filtro.estado = estado;
    if (categoriaId) filtro.categoriaId = Number(categoriaId);
    return await Equipo.find(filtro).sort({ _id: 1 });
  }

  async getEquipo(id) {
    return await Equipo.findById(Number(id));
  }

  // El _id es numérico: se calcula el siguiente a partir del mayor existente
  async createEquipo(data) {
    const ultimo = await Equipo.findOne().sort({ _id: -1 });
    const equipo = new Equipo({ ...data, _id: ultimo ? ultimo._id + 1 : 1 });
    await equipo.save();
    return equipo;
  }

  async updateEquipo(id, data) {
    delete data._id; // el _id no se modifica
    return await Equipo.findByIdAndUpdate(Number(id), data, { new: true, runValidators: true });
  }

  async deleteEquipo(id) {
    return await Equipo.findByIdAndDelete(Number(id));
  }

  // Reporte con agregación: equipos disponibles por categoría ($match + $group + $lookup)
  async disponiblesPorCategoria() {
    return await Equipo.aggregate([
      { $match: { estado: 'Disponible' } },
      { $group: { _id: '$categoriaId', disponibles: { $sum: 1 } } },
      { $lookup: { from: 'categorias', localField: '_id', foreignField: '_id', as: 'categoria' } },
      { $unwind: '$categoria' },
      { $project: { _id: 0, categoriaId: '$_id', categoria: '$categoria.nombre', disponibles: 1 } },
      { $sort: { disponibles: -1 } }
    ]);
  }
}

module.exports = new EquipoService();
