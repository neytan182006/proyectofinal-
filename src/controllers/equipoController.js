// src/controllers/equipoController.js
const equipoService = require('../services/equipoService');

class EquipoController {

  async getEquipos(req, res) {
    try {
      const equipos = await equipoService.getEquipos(req.query);
      res.json(equipos);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async getEquipo(req, res) {
    try {
      const equipo = await equipoService.getEquipo(req.params.id);
      if (!equipo) {
        return res.status(404).json({ error: 'Equipo no encontrado' });
      }
      res.json(equipo);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async createEquipo(req, res) {
    try {
      const equipo = await equipoService.createEquipo(req.body);
      res.status(201).json(equipo);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async updateEquipo(req, res) {
    try {
      const equipo = await equipoService.updateEquipo(req.params.id, req.body);
      if (!equipo) {
        return res.status(404).json({ error: 'Equipo no encontrado' });
      }
      res.json(equipo);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async deleteEquipo(req, res) {
    try {
      const equipo = await equipoService.deleteEquipo(req.params.id);
      if (!equipo) {
        return res.status(404).json({ error: 'Equipo no encontrado' });
      }
      res.json({ message: 'Equipo eliminado' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async reporteDisponibles(req, res) {
    try {
      res.json(await equipoService.disponiblesPorCategoria());
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new EquipoController();
