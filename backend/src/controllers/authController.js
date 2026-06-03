const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { query } = require('../config/db');

async function registrar(req, res) {
  try {
    const { nombre, email, telefono, password } = req.body;
    
    const existeUsuario = await query(`
      SELECT id FROM Usuarios WHERE email = @email AND activo = 1
    `, { email });
    
    if (existeUsuario.recordset.length > 0) {
      return res.status(400).json({ mensaje: 'El email ya está registrado' });
    }
    
    const passwordHash = await bcrypt.hash(password, 10);
    
    const rolResult = await query(`SELECT id FROM Roles WHERE nombre = 'usuario'`);
    const rolId = rolResult.recordset[0].id;
    
    const result = await query(`
      INSERT INTO Usuarios (nombre, email, telefono, password_hash, rol_id)
      OUTPUT INSERTED.id
      VALUES (@nombre, @email, @telefono, @passwordHash, @rolId)
    `, { nombre, email, telefono, passwordHash, rolId });
    
    const usuarioId = result.recordset[0].id;
    
    const token = jwt.sign(
      { id: usuarioId, email, rol: 'usuario' },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    );
    
    res.status(201).json({
      mensaje: 'Usuario registrado exitosamente',
      token,
      usuario: { id: usuarioId, nombre, email, rol: 'usuario' }
    });
  } catch (error) {
    console.error('Error al registrar usuario:', error);
    res.status(500).json({ mensaje: 'Error al registrar usuario' });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    
    const result = await query(`
      SELECT u.id, u.nombre, u.email, u.password_hash, r.nombre AS rol
      FROM Usuarios u
      INNER JOIN Roles r ON u.rol_id = r.id
      WHERE u.email = @email AND u.activo = 1
    `, { email });
    
    if (result.recordset.length === 0) {
      return res.status(401).json({ mensaje: 'Credenciales inválidas' });
    }
    
    const usuario = result.recordset[0];
    
    const passwordValido = await bcrypt.compare(password, usuario.password_hash);
    
    if (!passwordValido) {
      return res.status(401).json({ mensaje: 'Credenciales inválidas' });
    }
    
    const token = jwt.sign(
      { id: usuario.id, email: usuario.email, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    );
    
    res.json({
      mensaje: 'Login exitoso',
      token,
      usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol }
    });
  } catch (error) {
    console.error('Error al iniciar sesión:', error);
    res.status(500).json({ mensaje: 'Error al iniciar sesión' });
  }
}

async function obtenerPerfil(req, res) {
  try {
    const result = await query(`
      SELECT u.id, u.nombre, u.email, u.telefono, r.nombre AS rol
      FROM Usuarios u
      INNER JOIN Roles r ON u.rol_id = r.id
      WHERE u.id = @id AND u.activo = 1
    `, { id: req.usuario.id });
    
    if (result.recordset.length === 0) {
      return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    }
    
    res.json(result.recordset[0]);
  } catch (error) {
    console.error('Error al obtener perfil:', error);
    res.status(500).json({ mensaje: 'Error al obtener perfil' });
  }
}

module.exports = { registrar, login, obtenerPerfil };
