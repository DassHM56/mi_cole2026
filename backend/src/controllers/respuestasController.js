const { query } = require('../config/db');

async function obtenerRespuestasPorResena(req, res) {
  try {
    const { resenaId } = req.params;

    const result = await query(`
      SELECT
        rr.id,
        rr.usuario_id,
        rr.comentario,
        rr.created_at,
        rr.updated_at,
        u.nombre AS usuario_nombre
      FROM Resena_Respuestas rr
      INNER JOIN Usuarios u
        ON rr.usuario_id = u.id
      WHERE rr.resena_id = @resenaId
      AND rr.activo = 1
      ORDER BY rr.created_at ASC
    `, {
      resenaId: parseInt(resenaId)
    });

    res.json(result.recordset);

  } catch (error) {
    console.error('Error al obtener respuestas:', error);
    res.status(500).json({
      mensaje: 'Error al obtener respuestas'
    });
  }
}

async function crearRespuesta(req, res) {
  try {
    const { resena_id, comentario } = req.body;
    const usuario_id = req.usuario.id;

    const result = await query(`
      INSERT INTO Resena_Respuestas
      (
        resena_id,
        usuario_id,
        comentario
      )
      VALUES
      (
        @resenaId,
        @usuarioId,
        @comentario
      )

        SELECT SCOPE_IDENTITY() AS id;
    `, {
      resenaId: resena_id,
      usuarioId: usuario_id,
      comentario
    });

    res.status(201).json({
      mensaje: 'Respuesta creada exitosamente',
      id: result.recordset[0].id
    });

  } catch (error) {
    console.error('Error al crear respuesta:', error);
    res.status(500).json({
      mensaje: 'Error al crear respuesta'
    });
  }
}

async function actualizarRespuesta(req, res) {
  try {
    const { id } = req.params;
    const { comentario } = req.body;

    const usuario_id = req.usuario.id;

    const respuesta = await query(`
      SELECT usuario_id
      FROM Resena_Respuestas
      WHERE id = @id
      AND activo = 1
    `, {
      id: parseInt(id)
    });

    if (respuesta.recordset.length === 0) {
      return res.status(404).json({
        mensaje: 'Respuesta no encontrada'
      });
    }

    if (
      respuesta.recordset[0].usuario_id !== usuario_id &&
      req.usuario.rol !== 'admin'
    ) {
      return res.status(403).json({
        mensaje: 'No autorizado'
      });
    }

    await query(`
      UPDATE Resena_Respuestas
      SET comentario = @comentario,
          updated_at = GETDATE()
      WHERE id = @id
    `, {
      id: parseInt(id),
      comentario
    });

    res.json({
      mensaje: 'Respuesta actualizada exitosamente'
    });

  } catch (error) {
    console.error('Error al actualizar respuesta:', error);
    res.status(500).json({
      mensaje: 'Error al actualizar respuesta'
    });
  }
}

async function eliminarRespuesta(req, res) {
  try {
    const { id } = req.params;

    const usuario_id = req.usuario.id;

    const respuesta = await query(`
      SELECT usuario_id
      FROM Resena_Respuestas
      WHERE id = @id
      AND activo = 1
    `, {
      id: parseInt(id)
    });

    if (respuesta.recordset.length === 0) {
      return res.status(404).json({
        mensaje: 'Respuesta no encontrada'
      });
    }

    if (
      respuesta.recordset[0].usuario_id !== usuario_id &&
      req.usuario.rol !== 'admin'
    ) {
      return res.status(403).json({
        mensaje: 'No autorizado'
      });
    }

    await query(`
      UPDATE Resena_Respuestas
      SET activo = 0
      WHERE id = @id
    `, {
      id: parseInt(id)
    });

    res.json({
      mensaje: 'Respuesta eliminada exitosamente'
    });

  } catch (error) {
    console.error('Error al eliminar respuesta:', error);
    res.status(500).json({
      mensaje: 'Error al eliminar respuesta'
    });
  }
}

module.exports = {
  obtenerRespuestasPorResena,
  crearRespuesta,
  actualizarRespuesta,
  eliminarRespuesta
};