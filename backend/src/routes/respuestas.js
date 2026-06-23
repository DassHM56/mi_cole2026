const express = require('express');
const router = express.Router();
const { verificarToken } = require('../middleware/auth');
const {
  obtenerRespuestasPorResena,
  crearRespuesta,
  actualizarRespuesta,
  eliminarRespuesta
} = require('../controllers/respuestasController');

router.get('/resena/:resenaId', obtenerRespuestasPorResena);
router.post('/', verificarToken, crearRespuesta);
router.put('/:id', verificarToken, actualizarRespuesta);
router.delete('/:id', verificarToken, eliminarRespuesta);

module.exports = router;