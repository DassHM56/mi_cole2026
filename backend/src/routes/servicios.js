const express = require('express');
const router = express.Router();
const { verificarToken, verificarRol } = require('../middleware/auth');
const {
  obtenerServicios,
  obtenerServicioPorId,
  crearServicio,
  actualizarServicio,
  eliminarServicio
} = require('../controllers/serviciosController');

router.get('/', obtenerServicios);
router.get('/:id', obtenerServicioPorId);
router.post('/', verificarToken, verificarRol('admin', 'editor'), crearServicio);
router.put('/:id', verificarToken, verificarRol('admin', 'editor'), actualizarServicio);
router.delete('/:id', verificarToken, verificarRol('admin'), eliminarServicio);

module.exports = router;
