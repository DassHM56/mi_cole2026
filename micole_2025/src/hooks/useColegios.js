import { useState, useEffect, useCallback} from 'react';
import colegiosService from '../services/colegiosService';


function useColegios() {
  const [colegios, setColegios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filtros, setFiltros] = useState(null);

  useEffect(() => {
    const cargarColegios = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('🔄 Cargando colegios con filtros:', filtros);
        const data = await colegiosService.obtenerTodos(filtros || {});
        console.log('✅ Colegios cargados:', data.length, 'resultados');
        setColegios(data);
      } catch (err) {
        setError(err.message);
        console.error('❌ Error al cargar colegios:', err);
      } finally {
        setLoading(false);
      }
    };

    cargarColegios();
  }, [filtros]);

  const actualizarFiltros = useCallback((nuevosFiltros) => {
    setFiltros(nuevosFiltros);
  }, []);

  const limpiarFiltros = useCallback(() => {
    setFiltros(null);
  }, []);

  const recargar = useCallback(async () => {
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
  }, [filtros]);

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
