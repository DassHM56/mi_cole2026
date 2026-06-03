const express = require('express');
const router = express.Router();
const { verificarToken, verificarRol } = require('../middleware/auth');
const {
  obtenerColegios,
  obtenerColegioPorId,
  crearColegio,
  actualizarColegio,
  eliminarColegio
} = require('../controllers/colegiosController');

router.get('/', obtenerColegios);
router.get('/:id', obtenerColegioPorId);
router.post('/', verificarToken, verificarRol('admin', 'editor'), crearColegio);
router.put('/:id', verificarToken, verificarRol('admin', 'editor'), actualizarColegio);
router.delete('/:id', verificarToken, verificarRol('admin'), eliminarColegio);

module.exports = router;
