const bcrypt = require('bcryptjs');
const { query } = require('../config/db');

async function obtenerUsuarios(req, res) {
  try {
    const result = await query(`
      SELECT u.id, u.nombre, u.email, u.telefono, r.nombre AS rol, u.created_at
      FROM Usuarios u
      INNER JOIN Roles r ON u.rol_id = r.id
      WHERE u.activo = 1
      ORDER BY u.created_at DESC
    `);
    
    res.json(result.recordset);
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({ mensaje: 'Error al obtener usuarios' });
  }
}

async function obtenerUsuarioPorId(req, res) {
  try {
    const { id } = req.params;
    
    const result = await query(`
      SELECT u.id, u.nombre, u.email, u.telefono, r.nombre AS rol
      FROM Usuarios u
      INNER JOIN Roles r ON u.rol_id = r.id
      WHERE u.id = @id AND u.activo = 1
    `, { id: parseInt(id) });
    
    if (result.recordset.length === 0) {
      return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    }
    
    res.json(result.recordset[0]);
  } catch (error) {
    console.error('Error al obtener usuario:', error);
    res.status(500).json({ mensaje: 'Error al obtener usuario' });
  }
}

async function actualizarUsuario(req, res) {
  try {
    const { id } = req.params;
    const { nombre, email, telefono, password, rol_id } = req.body;
    
    let sqlQuery = `UPDATE Usuarios SET nombre = @nombre, email = @email, telefono = @telefono`;
    const params = { id: parseInt(id), nombre, email, telefono };
    
    if (password) {
      const passwordHash = await bcrypt.hash(password, 10);
      sqlQuery += `, password_hash = @passwordHash`;
      params.passwordHash = passwordHash;
    }
    
    if (rol_id) {
      sqlQuery += `, rol_id = @rolId`;
      params.rolId = rol_id;
    }
    
    sqlQuery += `, updated_at = GETDATE() WHERE id = @id`;
    
    await query(sqlQuery, params);
    
    res.json({ mensaje: 'Usuario actualizado exitosamente' });
  } catch (error) {
    console.error('Error al actualizar usuario:', error);
    res.status(500).json({ mensaje: 'Error al actualizar usuario' });
  }
}

async function eliminarUsuario(req, res) {
  try {
    const { id } = req.params;
    
    await query(`UPDATE Usuarios SET activo = 0 WHERE id = @id`, { id: parseInt(id) });
    
    res.json({ mensaje: 'Usuario eliminado exitosamente' });
  } catch (error) {
    console.error('Error al eliminar usuario:', error);
    res.status(500).json({ mensaje: 'Error al eliminar usuario' });
  }
}

module.exports = {
  obtenerUsuarios,
  obtenerUsuarioPorId,
  actualizarUsuario,
  eliminarUsuario
};
