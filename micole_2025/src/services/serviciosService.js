import api from './api';

export const serviciosService = {
  obtenerTodos: async () => {
    return await api.get('/servicios');
  },

  obtenerPorId: async (id) => {
    return await api.get(`/servicios/${id}`);
  },

  crear: async (servicio) => {
    return await api.post('/servicios', servicio);
  },

  actualizar: async (id, servicio) => {
    return await api.put(`/servicios/${id}`, servicio);
  },

  eliminar: async (id) => {
    return await api.delete(`/servicios/${id}`);
  },
};

export default serviciosService;
