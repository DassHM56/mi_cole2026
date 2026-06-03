const express = require('express');
const router = express.Router();
const { verificarToken } = require('../middleware/auth');
const { registrar, login, obtenerPerfil } = require('../controllers/authController');

router.post('/registro', registrar);
router.post('/login', login);
router.get('/perfil', verificarToken, obtenerPerfil);

module.exports = router;
