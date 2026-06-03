import api from './api';

export const authService = {
  login: async (email, password) => {
    const data = await api.post('/auth/login', { email, password });
    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('usuario', JSON.stringify(data.usuario));
    }
    return data;
  },

  registro: async (nombre, email, telefono, password) => {
    const data = await api.post('/auth/registro', { nombre, email, telefono, password });
    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('usuario', JSON.stringify(data.usuario));
    }
    return data;
  },

  obtenerPerfil: async () => {
    return await api.get('/auth/perfil');
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
  },

  estaAutenticado: () => {
    return !!localStorage.getItem('token');
  },

  obtenerUsuario: () => {
    const usuario = localStorage.getItem('usuario');
    return usuario ? JSON.parse(usuario) : null;
  },
};

export default authService;
