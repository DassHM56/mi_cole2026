const { query } = require('../config/db');

async function obtenerResenasPorColegio(req, res) {
  try {
    const { colegioId } = req.params;
    
    const result = await query(`
      SELECT r.id, r.usuario_id, r.calificacion, r.comentario, r.created_at, r.updated_at, r.editada,
             u.nombre AS usuario_nombre
      FROM Resenas r
      INNER JOIN Usuarios u ON r.usuario_id = u.id
      WHERE r.colegio_id = @colegioId AND r.activo = 1
      ORDER BY r.created_at DESC
    `, { colegioId: parseInt(colegioId) });
    
    res.json(result.recordset);
  } catch (error) {
    console.error('Error al obtener reseñas:', error);
    res.status(500).json({ mensaje: 'Error al obtener reseñas' });
  }
}

async function crearResena(req, res) {
  try {
    const { colegio_id, calificacion, comentario } = req.body;
    const usuario_id = req.usuario.id;
    
    const existeResena = await query(`
      SELECT id FROM Resenas 
      WHERE colegio_id = @colegioId AND usuario_id = @usuarioId AND activo = 1
    `, { colegioId: colegio_id, usuarioId: usuario_id });
    
    if (existeResena.recordset.length > 0) {
      return res.status(400).json({ mensaje: 'Ya has dejado una reseña para este colegio' });
    }
    
    const result = await query(`
      INSERT INTO Resenas (colegio_id, usuario_id, calificacion, comentario)
      VALUES (@colegioId, @usuarioId, @calificacion, @comentario)
      SELECT SCOPE_IDENTITY() AS id;
    `, {
      colegioId: colegio_id,
      usuarioId: usuario_id,
      calificacion: parseInt(calificacion),
      comentario
    });
    
    res.status(201).json({ mensaje: 'Reseña creada exitosamente', id: result.recordset[0].id });
  } catch (error) {
    console.error('Error al crear reseña:', error);
    res.status(500).json({ mensaje: 'Error al crear reseña' });
  }
}

async function actualizarResena(req, res) {
  try {
    const { id } = req.params;
    const { calificacion, comentario } = req.body;
    const usuario_id = req.usuario.id;
    
    const resena = await query(`
      SELECT usuario_id FROM Resenas WHERE id = @id AND activo = 1
    `, { id: parseInt(id) });
    
    if (resena.recordset.length === 0) {
      return res.status(404).json({ mensaje: 'Reseña no encontrada' });
    }
    
    if (resena.recordset[0].usuario_id !== usuario_id && req.usuario.rol !== 'admin') {
      return res.status(403).json({ mensaje: 'No autorizado' });
    }
    
    await query(`
      UPDATE Resenas 
      SET calificacion = @calificacion, comentario = @comentario, editada = 1, updated_at = GETDATE()
      WHERE id = @id
    `, { id: parseInt(id), calificacion: parseInt(calificacion), comentario });
    
    res.json({ mensaje: 'Reseña actualizada exitosamente' });
  } catch (error) {
    console.error('Error al actualizar reseña:', error);
    res.status(500).json({ mensaje: 'Error al actualizar reseña' });
  }
}

async function eliminarResena(req, res) {
  try {
    const { id } = req.params;
    const usuario_id = req.usuario.id;
    
    const resena = await query(`
      SELECT usuario_id FROM Resenas WHERE id = @id AND activo = 1
    `, { id: parseInt(id) });
    
    if (resena.recordset.length === 0) {
      return res.status(404).json({ mensaje: 'Reseña no encontrada' });
    }
    
    if (resena.recordset[0].usuario_id !== usuario_id && req.usuario.rol !== 'admin') {
      return res.status(403).json({ mensaje: 'No autorizado' });
    }
    
    await query(`UPDATE Resenas SET activo = 0 WHERE id = @id`, { id: parseInt(id) });
    
    res.json({ mensaje: 'Reseña eliminada exitosamente' });
  } catch (error) {
    console.error('Error al eliminar reseña:', error);
    res.status(500).json({ mensaje: 'Error al eliminar reseña' });
  }
}

module.exports = {
  obtenerResenasPorColegio,
  crearResena,
  actualizarResena,
  eliminarResena
};
