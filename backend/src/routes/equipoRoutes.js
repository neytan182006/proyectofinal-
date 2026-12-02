// src/routes/equipoRoutes.js
const express = require('express');
const router = express.Router();
const equipoController = require('../controllers/equipoController');

router.get('/equipos/reporte/disponibles', equipoController.reporteDisponibles); // agregación
router.get('/equipos', equipoController.getEquipos);          // listar (filtros: ?buscar= &estado= &categoriaId=)
router.get('/equipos/:id', equipoController.getEquipo);       // obtener uno
router.post('/equipos', equipoController.createEquipo);       // agregar
router.put('/equipos/:id', equipoController.updateEquipo);    // actualizar
router.delete('/equipos/:id', equipoController.deleteEquipo); // eliminar

module.exports = router;
