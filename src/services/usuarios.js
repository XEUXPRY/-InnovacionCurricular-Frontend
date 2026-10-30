import api from './api';
const recurso = '/usuarios';

export const usuariosService = {
  obtenerTodos: async () => { const { data } = await api.get(recurso); return data; },
  obtenerPorId: async (id) => { const { data } = await api.get(`${recurso}/${id}`); return data; },
  crear: async (obj) => { const { data } = await api.post(recurso, obj); return data; },
  actualizar: async (id, obj) => { const { data } = await api.put(`${recurso}/${id}`, obj); return data; },
  eliminar: async (id) => { await api.delete(`${recurso}/${id}`); },
};