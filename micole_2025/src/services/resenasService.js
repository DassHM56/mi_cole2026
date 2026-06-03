import api from './api';

export const resenasService = {
  obtenerPorColegio: async (colegioId) => {
    return await api.get(`/resenas/colegio/${colegioId}`);
  },

  crear: async (colegio_id, calificacion, comentario) => {
    return await api.post('/resenas', { colegio_id, calificacion, comentario });
  },

  actualizar: async (id, calificacion, comentario) => {
    return await api.put(`/resenas/${id}`, { calificacion, comentario });
  },

  eliminar: async (id) => {
    return await api.delete(`/resenas/${id}`);
  },
};

export default resenasService;
