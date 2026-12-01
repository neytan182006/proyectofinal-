// src/routes/cursoRoutes.js
const express = require('express');
const router = express.Router();
const cursoController = require('../controllers/cursoController');

router.get('/cursos', cursoController.getCursos);          // listar (y buscar con ?buscar=)
router.get('/cursos/:id', cursoController.getCurso);       // obtener uno
router.post('/cursos', cursoController.createCurso);       // agregar
router.put('/cursos/:id', cursoController.updateCurso);    // actualizar
router.delete('/cursos/:id', cursoController.deleteCurso); // eliminar

module.exports = router;
