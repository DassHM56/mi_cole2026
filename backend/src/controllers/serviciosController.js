const { query } = require('../config/db');

async function obtenerServicios(req, res) {
  try {
    const result = await query(`
      SELECT id, titulo, descripcion, imagen_url
      FROM Servicios
      WHERE activo = 1
      ORDER BY id
    `);
    
    res.json(result.recordset);
  } catch (error) {
    console.error('Error al obtener servicios:', error);
    res.status(500).json({ mensaje: 'Error al obtener servicios' });
  }
}

async function obtenerServicioPorId(req, res) {
  try {
    const { id } = req.params;
    
    const result = await query(`
      SELECT id, titulo, descripcion, imagen_url
      FROM Servicios
      WHERE id = @id AND activo = 1
    `, { id: parseInt(id) });
    
    if (result.recordset.length === 0) {
      return res.status(404).json({ mensaje: 'Servicio no encontrado' });
    }
    
    res.json(result.recordset[0]);
  } catch (error) {
    console.error('Error al obtener servicio:', error);
    res.status(500).json({ mensaje: 'Error al obtener servicio' });
  }
}

async function crearServicio(req, res) {
  try {
    const { titulo, descripcion, imagen_url } = req.body;
    
    const result = await query(`
      INSERT INTO Servicios (titulo, descripcion, imagen_url)
      OUTPUT INSERTED.id
      VALUES (@titulo, @descripcion, @imagenUrl)
    `, { titulo, descripcion, imagenUrl: imagen_url });
    
    res.status(201).json({ mensaje: 'Servicio creado exitosamente', id: result.recordset[0].id });
  } catch (error) {
    console.error('Error al crear servicio:', error);
    res.status(500).json({ mensaje: 'Error al crear servicio' });
  }
}

async function actualizarServicio(req, res) {
  try {
    const { id } = req.params;
    const { titulo, descripcion, imagen_url } = req.body;
    
    await query(`
      UPDATE Servicios 
      SET titulo = @titulo, descripcion = @descripcion, imagen_url = @imagenUrl, updated_at = GETDATE()
      WHERE id = @id
    `, { id: parseInt(id), titulo, descripcion, imagenUrl: imagen_url });
    
    res.json({ mensaje: 'Servicio actualizado exitosamente' });
  } catch (error) {
    console.error('Error al actualizar servicio:', error);
    res.status(500).json({ mensaje: 'Error al actualizar servicio' });
  }
}

async function eliminarServicio(req, res) {
  try {
    const { id } = req.params;
    
    await query(`UPDATE Servicios SET activo = 0 WHERE id = @id`, { id: parseInt(id) });
    
    res.json({ mensaje: 'Servicio eliminado exitosamente' });
  } catch (error) {
    console.error('Error al eliminar servicio:', error);
    res.status(500).json({ mensaje: 'Error al eliminar servicio' });
  }
}

module.exports = {
  obtenerServicios,
  obtenerServicioPorId,
  crearServicio,
  actualizarServicio,
  eliminarServicio
};
