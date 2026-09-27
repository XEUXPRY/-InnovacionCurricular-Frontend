import api from './api';

const recurso = '/aspectosnormativos';

export const aspectosNormativosService = {
  obtenerTodos: async () => {
    const { data } = await api.get(recurso);
    return data;
  },

  obtenerPorId: async (id) => {
    const { data } = await api.get(`${recurso}/${id}`);
    return data;
  },

  crear: async (aspecto) => {
    const { data } = await api.post(recurso, aspecto);
    return data;
  },

  actualizar: async (id, aspecto) => {
    await api.put(`${recurso}/${id}`, aspecto);
  },

  eliminar: async (id) => {
    await api.delete(`${recurso}/${id}`);
  },
};