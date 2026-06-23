import api from './api';

export const colegiosService = {
  obtenerTodos: async (filtros = {}) => {
    const params = new URLSearchParams();
    
    if (filtros.distrito && filtros.distrito.trim() !== '') {
      params.append('distrito', filtros.distrito.trim());
    }
    if (filtros.nivel && filtros.nivel.trim() !== '') {
      params.append('nivel', filtros.nivel.trim());
    }
    if (filtros.precioMax && filtros.precioMax.toString().trim() !== '') {
      params.append('precioMax', filtros.precioMax);
    }
    if (filtros.calificacionMin && filtros.calificacionMin.toString().trim() !== '') {
      params.append('calificacionMin', filtros.calificacionMin);
    }
    if (filtros.busqueda && filtros.busqueda.trim() !== '') {
      params.append('busqueda', filtros.busqueda.trim());
    }
    
    const queryString = params.toString() ? `?${params.toString()}` : '';
    const url = `/colegios${queryString}`;
    console.log('🌐 URL de request:', url);
    return await api.get(url);
  },

  obtenerPorId: async (id) => {
    return await api.get(`/colegios/${id}`);
  },
  
  crear: async (colegio) => {
    return await api.post('/colegios', colegio);
  },

  actualizar: async (id, colegio) => {
    return await api.put(`/colegios/${id}`, colegio);
  },

  eliminar: async (id) => {
    return await api.delete(`/colegios/${id}`);
  },
};

export default colegiosService;
