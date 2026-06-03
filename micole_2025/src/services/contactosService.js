import api from './api';

export const contactosService = {
  enviar: async (datos) => {
    return await api.post('/contactos', datos);
  },

  obtenerTodos: async (estado) => {
    const queryString = estado ? `?estado=${estado}` : '';
    return await api.get(`/contactos${queryString}`);
  },

  actualizarEstado: async (id, estado) => {
    return await api.patch(`/contactos/${id}/estado`, { estado });
  },

  eliminar: async (id) => {
    return await api.delete(`/contactos/${id}`);
  },
};

export default contactosService;
