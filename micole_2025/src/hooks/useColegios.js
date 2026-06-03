import { useState, useEffect, useCallback } from 'react';
import colegiosService from '../services/colegiosService';

function useColegios(filtrosIniciales = {}) {
  const [colegios, setColegios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filtros, setFiltros] = useState(filtrosIniciales);

  const cargarColegios = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await colegiosService.obtenerTodos(filtros);
      setColegios(data);
    } catch (err) {
      setError(err.message);
      console.error('Error al cargar colegios:', err);
    } finally {
      setLoading(false);
    }
  }, [filtros]);

  useEffect(() => {
    cargarColegios();
  }, [cargarColegios]);

  const actualizarFiltros = (nuevosFiltros) => {
    setFiltros(prev => ({ ...prev, ...nuevosFiltros }));
  };

  const limpiarFiltros = () => {
    setFiltros({});
  };

  return {
    colegios,
    loading,
    error,
    filtros,
    actualizarFiltros,
    limpiarFiltros,
    recargar: cargarColegios,
  };
}

export default useColegios;
