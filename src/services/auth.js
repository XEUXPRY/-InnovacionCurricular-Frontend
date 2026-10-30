import api from './api';

const AUTH_ENDPOINT = '/Auth/login';
const USUARIOS_ENDPOINT = '/usuarios';

export const authService = {
  login: async (credentials) => {
    const { data } = await api.post(AUTH_ENDPOINT, credentials);
    return data;
  },

  obtenerTodos: async () => {
    const { data } = await api.get(USUARIOS_ENDPOINT);
    return data;
  },

  obtenerPorId: async (id) => {
    const { data } = await api.get(`${USUARIOS_ENDPOINT}/${id}`);
    return data;
  },

  crear: async (usuario) => {
    const { data } = await api.post(USUARIOS_ENDPOINT, usuario);
    return data;
  },

  actualizar: async (id, usuario) => {
    const { data } = await api.put(`${USUARIOS_ENDPOINT}/${id}`, usuario);
    return data;
  },

  eliminar: async (id) => {
    await api.delete(`${USUARIOS_ENDPOINT}/${id}`);
  },
};