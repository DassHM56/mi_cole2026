const express = require('express');
const router = express.Router();
const { verificarToken, verificarRol } = require('../middleware/auth');
const {
  obtenerContactos,
  crearContacto,
  actualizarEstadoContacto,
  eliminarContacto
} = require('../controllers/contactosController');

router.get('/', verificarToken, verificarRol('admin'), obtenerContactos);
router.post('/', crearContacto);
router.patch('/:id/estado', verificarToken, verificarRol('admin'), actualizarEstadoContacto);
router.delete('/:id', verificarToken, verificarRol('admin'), eliminarContacto);

module.exports = router;
