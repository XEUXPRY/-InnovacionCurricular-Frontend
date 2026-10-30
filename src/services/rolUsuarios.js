import api from './api';
const recurso = '/rolusuarios';

export const rolUsuariosService = {
  obtenerTodos: async () => { const { data } = await api.get(recurso); return data; },
  obtenerPorUsuario: async (usuarioId) => { const { data } = await api.get(`${recurso}/usuario/${usuarioId}`); return data; },
  obtenerPorRol: async (rolId) => { const { data } = await api.get(`${recurso}/rol/${rolId}`); return data; },
  asignar: async (usuarioId, rolId) => {
    const { data } = await api.post(recurso, null, { params: { usuarioId, rolId } });
    return data;
  },
  desasignar: async (usuarioId, rolId) => {
    await api.delete(recurso, { params: { usuarioId, rolId } });
  },
};