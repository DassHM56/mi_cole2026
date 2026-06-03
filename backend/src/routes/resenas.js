const express = require('express');
const router = express.Router();
const { verificarToken, verificarRol } = require('../middleware/auth');
const {
  obtenerResenasPorColegio,
  crearResena,
  actualizarResena,
  eliminarResena
} = require('../controllers/resenasController');

router.get('/colegio/:colegioId', obtenerResenasPorColegio);
router.post('/', verificarToken, crearResena);
router.put('/:id', verificarToken, actualizarResena);
router.delete('/:id', verificarToken, eliminarResena);

module.exports = router;
