const express = require('express');
const router = express.Router();
const { verificarToken, verificarRol } = require('../middleware/auth');
const {
  obtenerUsuarios,
  obtenerUsuarioPorId,
  actualizarUsuario,
  eliminarUsuario
} = require('../controllers/usuariosController');

router.get('/', verificarToken, verificarRol('admin'), obtenerUsuarios);
router.get('/:id', verificarToken, obtenerUsuarioPorId);
router.put('/:id', verificarToken, verificarRol('admin'), actualizarUsuario);
router.delete('/:id', verificarToken, verificarRol('admin'), eliminarUsuario);

module.exports = router;
