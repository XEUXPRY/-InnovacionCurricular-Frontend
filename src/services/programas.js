import api from './api';

const recurso = '/programas';

export const programasService = {
  obtenerTodos: async () => {
    const { data } = await api.get(recurso);
    return data;
  },

  obtenerPorId: async (id) => {
    const { data } = await api.get(`${recurso}/${id}`);
    return data;
  },

  crear: async (programa) => {
    const { data } = await api.post(recurso, programa);
    return data;
  },

  actualizar: async (id, programa) => {
    await api.put(`${recurso}/${id}`, programa);
  },

  eliminar: async (id) => {
    await api.delete(`${recurso}/${id}`);
  },
};