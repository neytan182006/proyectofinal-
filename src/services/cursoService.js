// src/services/cursoService.js
const Curso = require('../models/Curso');

class CursoService {

  // Listar todos; si viene "buscar", filtra por nombre o código con $regex
  async getCursos(buscar) {
    let filtro = {};
    if (buscar) {
      filtro = {
        $or: [
          { nombre: { $regex: buscar, $options: 'i' } },
          { codigo: { $regex: buscar, $options: 'i' } }
        ]
      };
    }
    return await Curso.find(filtro).sort({ codigo: 1 });
  }

  async getCurso(id) {
    return await Curso.findById(id);
  }

  async createCurso(data) {
    const curso = new Curso(data);
    await curso.save();
    return curso;
  }

  async updateCurso(id, data) {
    return await Curso.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  async deleteCurso(id) {
    return await Curso.findByIdAndDelete(id);
  }
}

module.exports = new CursoService();
