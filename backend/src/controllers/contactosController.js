const { query } = require('../config/db');

async function obtenerContactos(req, res) {
  try {
    const { estado } = req.query;
    
    let sqlQuery = `
      SELECT id, nombre, email, telefono, mensaje, estado, created_at
      FROM Contactos
      WHERE activo = 1
    `;
    
    if (estado) {
      sqlQuery += ` AND estado = @estado`;
    }
    
    sqlQuery += ` ORDER BY created_at DESC`;
    
    const result = await query(sqlQuery, estado ? { estado } : {});
    
    res.json(result.recordset);
  } catch (error) {
    console.error('Error al obtener contactos:', error);
    res.status(500).json({ mensaje: 'Error al obtener contactos' });
  }
}

async function crearContacto(req, res) {
  try {
    const { nombre, email, telefono, mensaje } = req.body;
    
    const result = await query(`
      INSERT INTO Contactos (nombre, email, telefono, mensaje)
      OUTPUT INSERTED.id
      VALUES (@nombre, @email, @telefono, @mensaje)
    `, { nombre, email, telefono, mensaje });
    
    res.status(201).json({ mensaje: 'Mensaje enviado exitosamente', id: result.recordset[0].id });
  } catch (error) {
    console.error('Error al crear contacto:', error);
    res.status(500).json({ mensaje: 'Error al enviar mensaje' });
  }
}

async function actualizarEstadoContacto(req, res) {
  try {
    const { id } = req.params;
    const { estado } = req.body;
    
    const estadosValidos = ['pendiente', 'en_proceso', 'respondido', 'cerrado'];
    if (!estadosValidos.includes(estado)) {
      return res.status(400).json({ mensaje: 'Estado inválido' });
    }
    
    await query(`
      UPDATE Contactos 
      SET estado = @estado, updated_at = GETDATE()
      WHERE id = @id
    `, { id: parseInt(id), estado });
    
    res.json({ mensaje: 'Estado actualizado exitosamente' });
  } catch (error) {
    console.error('Error al actualizar contacto:', error);
    res.status(500).json({ mensaje: 'Error al actualizar contacto' });
  }
}

async function eliminarContacto(req, res) {
  try {
    const { id } = req.params;
    
    await query(`UPDATE Contactos SET activo = 0 WHERE id = @id`, { id: parseInt(id) });
    
    res.json({ mensaje: 'Contacto eliminado exitosamente' });
  } catch (error) {
    console.error('Error al eliminar contacto:', error);
    res.status(500).json({ mensaje: 'Error al eliminar contacto' });
  }
}

module.exports = {
  obtenerContactos,
  crearContacto,
  actualizarEstadoContacto,
  eliminarContacto
};
