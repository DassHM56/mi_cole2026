import api from './api';

export const respuestasService = {

  obtenerPorResena: async (resenaId) => {
    return await api.get(`/respuestas/resena/${resenaId}`);
  },

  crear: async (resena_id, comentario) => {
    return await api.post('/respuestas', {
      resena_id,
      comentario
    });
  },

  actualizar: async (id, comentario) => {
    return await api.put(`/respuestas/${id}`, {
      comentario
    });
  },

  eliminar: async (id) => {
    return await api.delete(`/respuestas/${id}`);
  }
};

export default respuestasService;