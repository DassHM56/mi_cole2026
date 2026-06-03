import api from './api';

export const colegiosService = {
  obtenerTodos: async (filtros = {}) => {
    const params = new URLSearchParams();
    
    if (filtros.distrito) params.append('distrito', filtros.distrito);
    if (filtros.nivel) params.append('nivel', filtros.nivel);
    if (filtros.precioMax) params.append('precioMax', filtros.precioMax);
    if (filtros.calificacionMin) params.append('calificacionMin', filtros.calificacionMin);
    if (filtros.busqueda) params.append('busqueda', filtros.busqueda);
    
    const queryString = params.toString() ? `?${params.toString()}` : '';
    return await api.get(`/colegios${queryString}`);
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
