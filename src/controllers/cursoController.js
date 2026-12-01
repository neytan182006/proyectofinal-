// src/controllers/cursoController.js
const cursoService = require('../services/cursoService');

class CursoController {

  async getCursos(req, res) {
    try {
      const cursos = await cursoService.getCursos(req.query.buscar);
      res.json(cursos);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async getCurso(req, res) {
    try {
      const curso = await cursoService.getCurso(req.params.id);
      if (!curso) {
        return res.status(404).json({ error: 'Curso no encontrado' });
      }
      res.json(curso);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async createCurso(req, res) {
    try {
      const curso = await cursoService.createCurso(req.body);
      res.status(201).json(curso);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async updateCurso(req, res) {
    try {
      const curso = await cursoService.updateCurso(req.params.id, req.body);
      if (!curso) {
        return res.status(404).json({ error: 'Curso no encontrado' });
      }
      res.json(curso);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async deleteCurso(req, res) {
    try {
      const curso = await cursoService.deleteCurso(req.params.id);
      if (!curso) {
        return res.status(404).json({ error: 'Curso no encontrado' });
      }
      res.json({ message: 'Curso eliminado' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new CursoController();
