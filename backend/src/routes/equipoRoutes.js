const express = require('express');
const router = express.Router();
const equipoController = require('../controllers/equipoController');

router.get('/equipos/reporte/disponibles', equipoController.reporteDisponibles);
router.get('/equipos', equipoController.getEquipos);
router.get('/equipos/:id', equipoController.getEquipo);
router.post('/equipos', equipoController.createEquipo);
router.put('/equipos/:id', equipoController.updateEquipo);
router.delete('/equipos/:id', equipoController.deleteEquipo);

module.exports = router;
