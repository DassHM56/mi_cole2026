import { useState, useEffect } from 'react';
import colegiosService from '../services/colegiosService';

function useColegio(id) {
  const [colegio, setColegio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const cargarColegio = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await colegiosService.obtenerPorId(id);
        setColegio(data);
      } catch (err) {
        setError(err.message);
        console.error('Error al cargar colegio:', err);
      } finally {
        setLoading(false);
      }
    };

    cargarColegio();
  }, [id]);

  return { colegio, loading, error };
}

export default useColegio;
