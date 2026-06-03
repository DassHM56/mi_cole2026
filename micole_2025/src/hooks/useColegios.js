import { useState, useEffect } from 'react';
import colegiosService from '../services/colegiosService';

function useColegios(filtrosIniciales = {}) {
  const [colegios, setColegios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filtros, setFiltros] = useState(filtrosIniciales);

  useEffect(() => {
    const cargarColegios = async () => {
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
    };

    cargarColegios();
  }, [filtros]);

  const actualizarFiltros = (nuevosFiltros) => {
    setFiltros(prev => ({ ...prev, ...nuevosFiltros }));
  };

  const limpiarFiltros = () => {
    setFiltros({});
  };

  const recargar = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await colegiosService.obtenerTodos(filtros);
      setColegios(data);
    } catch (err) {
      setError(err.message);
      console.error('Error al recargar colegios:', err);
    } finally {
      setLoading(false);
    }
  };

  return {
    colegios,
    loading,
    error,
    filtros,
    actualizarFiltros,
    limpiarFiltros,
    recargar,
  };
}

export default useColegios;
