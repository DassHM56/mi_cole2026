  const { query } = require('../config/db');

  async function obtenerColegios(req, res) {
    try {
      const { distrito, nivel, precioMax, calificacionMin, busqueda } = req.query;
      
      let sqlQuery = `
        SELECT c.id, c.nombre, c.ubicacion, c.distrito, c.mensualidad_aprox, 
              c.calificacion_promedio, c.descripcion, c.imagen_url,
              COUNT(DISTINCT r.id) AS cantidad_resenas,
              (
                SELECT STRING_AGG(distinct_n.nombre, ', ')
                FROM (
                  SELECT DISTINCT n2.nombre
                  FROM Colegio_Niveles cn2
                  INNER JOIN Niveles n2 ON cn2.nivel_id = n2.id
                  WHERE cn2.colegio_id = c.id
                ) AS distinct_n
              ) AS niveles
        FROM Colegios c
        LEFT JOIN Resenas r ON c.id = r.colegio_id AND r.activo = 1
        WHERE c.activo = 1
      `;
      
      const params = {};
      
      if (distrito && distrito.trim() !== '') {
        sqlQuery += ` AND c.distrito = @distrito`;
        params.distrito = distrito.trim();
      }
      
      if (nivel && nivel.trim() !== '') {
        sqlQuery += ` 
          AND EXISTS (
            SELECT 1 FROM Colegio_Niveles cn2
            INNER JOIN Niveles n2 ON cn2.nivel_id = n2.id
            WHERE cn2.colegio_id = c.id AND n2.nombre = @nivel
          )
        `;
        params.nivel = nivel.trim();
      }
      
    if (precioMax && precioMax.trim() !== '' && !isNaN(precioMax)) {
      sqlQuery += ` AND c.mensualidad_aprox <= @precioMax`;
      params.precioMax = parseFloat(precioMax);
    }
    
    if (calificacionMin && calificacionMin.trim() !== '' && !isNaN(calificacionMin)) {
      sqlQuery += ` AND c.calificacion_promedio >= @calificacionMin`;
      params.calificacionMin = parseFloat(calificacionMin);
    }
    
    if (busqueda && busqueda.trim() !== '') {
      sqlQuery += ` AND c.nombre LIKE @busqueda`;
      params.busqueda = `%${busqueda.trim()}%`;
    }
    
    sqlQuery += ` GROUP BY c.id, c.nombre, c.ubicacion, c.distrito, c.mensualidad_aprox, 
                  c.calificacion_promedio, c.descripcion, c.imagen_url`;
    
    const result = await query(sqlQuery, params);
    
    const colegios = result.recordset.map(c => ({
      ...c,
      niveles: c.niveles ? c.niveles.split(', ') : []
    }));
    
    res.json(colegios);
  } catch (error) {
    console.error('Error al obtener colegios:', error);
    res.status(500).json({ mensaje: 'Error al obtener colegios', error: error.message });
  }
}

async function obtenerColegioPorId(req, res) {
  try {
    const { id } = req.params;
    
    const result = await query(`
      SELECT c.id, c.nombre, c.ubicacion, c.distrito, c.mensualidad_aprox, 
             c.calificacion_promedio, c.descripcion, c.imagen_url,
             COUNT(DISTINCT r.id) AS cantidad_resenas,
             (
               SELECT STRING_AGG(distinct_n.nombre, ', ')
               FROM (
                 SELECT DISTINCT n2.nombre
                 FROM Colegio_Niveles cn2
                 INNER JOIN Niveles n2 ON cn2.nivel_id = n2.id
                 WHERE cn2.colegio_id = c.id
               ) AS distinct_n
             ) AS niveles
      FROM Colegios c
      LEFT JOIN Resenas r ON c.id = r.colegio_id AND r.activo = 1
      WHERE c.id = @id AND c.activo = 1
      GROUP BY c.id, c.nombre, c.ubicacion, c.distrito, c.mensualidad_aprox, 
               c.calificacion_promedio, c.descripcion, c.imagen_url
    `, { id: parseInt(id) });
    
    if (result.recordset.length === 0) {
      return res.status(404).json({ mensaje: 'Colegio no encontrado' });
    }
    
    const colegio = result.recordset[0];
    colegio.niveles = colegio.niveles ? colegio.niveles.split(', ') : [];
    
    const imagenes = await query(`
      SELECT id, url, descripcion, orden 
      FROM Imagenes 
      WHERE colegio_id = @id AND activo = 1 
      ORDER BY orden
    `, { id: parseInt(id) });
    
    colegio.imagenes = imagenes.recordset;
    
    res.json(colegio);
  } catch (error) {
    console.error('Error al obtener colegio:', error);
    res.status(500).json({ mensaje: 'Error al obtener colegio' });
  }
}

async function crearColegio(req, res) {
  try {
    const { nombre, ubicacion, distrito, mensualidad_aprox, descripcion, imagen_url, niveles } = req.body;
    
    const result = await query(`
      INSERT INTO Colegios (nombre, ubicacion, distrito, mensualidad_aprox, descripcion, imagen_url)
      OUTPUT INSERTED.id
      VALUES (@nombre, @ubicacion, @distrito, @mensualidad, @descripcion, @imagenUrl)
    `, {
      nombre,
      ubicacion,
      distrito,
      mensualidad: parseFloat(mensualidad_aprox),
      descripcion,
      imagenUrl: imagen_url
    });
    
    const colegioId = result.recordset[0].id;
    
    if (niveles && niveles.length > 0) {
      for (const nivelNombre of niveles) {
        const nivelResult = await query(`SELECT id FROM Niveles WHERE nombre = @nombre`, { nombre: nivelNombre });
        if (nivelResult.recordset.length > 0) {
          await query(`
            INSERT INTO Colegio_Niveles (colegio_id, nivel_id) 
            VALUES (@colegioId, @nivelId)
          `, { colegioId, nivelId: nivelResult.recordset[0].id });
        }
      }
    }
    
    res.status(201).json({ mensaje: 'Colegio creado exitosamente', id: colegioId });
  } catch (error) {
    console.error('Error al crear colegio:', error);
    res.status(500).json({ mensaje: 'Error al crear colegio' });
  }
}

async function actualizarColegio(req, res) {
  try {
    const { id } = req.params;
    const { nombre, ubicacion, distrito, mensualidad_aprox, descripcion, imagen_url, niveles } = req.body;
    
    await query(`
      UPDATE Colegios 
      SET nombre = @nombre, ubicacion = @ubicacion, distrito = @distrito, 
          mensualidad_aprox = @mensualidad, descripcion = @descripcion, 
          imagen_url = @imagenUrl, updated_at = GETDATE()
      WHERE id = @id
    `, {
      id: parseInt(id),
      nombre,
      ubicacion,
      distrito,
      mensualidad: parseFloat(mensualidad_aprox),
      descripcion,
      imagenUrl: imagen_url
    });
    
    if (niveles) {
      await query(`DELETE FROM Colegio_Niveles WHERE colegio_id = @id`, { id: parseInt(id) });
      
      for (const nivelNombre of niveles) {
        const nivelResult = await query(`SELECT id FROM Niveles WHERE nombre = @nombre`, { nombre: nivelNombre });
        if (nivelResult.recordset.length > 0) {
          await query(`
            INSERT INTO Colegio_Niveles (colegio_id, nivel_id) 
            VALUES (@colegioId, @nivelId)
          `, { colegioId: parseInt(id), nivelId: nivelResult.recordset[0].id });
        }
      }
    }
    
    res.json({ mensaje: 'Colegio actualizado exitosamente' });
  } catch (error) {
    console.error('Error al actualizar colegio:', error);
    res.status(500).json({ mensaje: 'Error al actualizar colegio' });
  }
}

async function eliminarColegio(req, res) {
  try {
    const { id } = req.params;
    
    await query(`UPDATE Colegios SET activo = 0 WHERE id = @id`, { id: parseInt(id) });
    
    res.json({ mensaje: 'Colegio eliminado exitosamente' });
  } catch (error) {
    console.error('Error al eliminar colegio:', error);
    res.status(500).json({ mensaje: 'Error al eliminar colegio' });
  }
}

module.exports = {
  obtenerColegios,
  obtenerColegioPorId,
  crearColegio,
  actualizarColegio,
  eliminarColegio
};
