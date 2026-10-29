import api from './api';

const recurso = '/premios';

export const premiosService = {
  obtenerTodos: async () => {
    const { data } = await api.get(recurso);
    return data;
  },

  obtenerPorId: async (id) => {
    const { data } = await api.get(`${recurso}/${id}`);
    return data;
  },

  crear: async (premio) => {
    const { data } = await api.post(recurso, premio);
    return data;
  },

  actualizar: async (id, premio) => {
    await api.put(`${recurso}/${id}`, premio);
  },

  eliminar: async (id) => {
    await api.delete(`${recurso}/${id}`);
  },
};