import api from './api';

const recurso = '/universidades';

export const universidadesService = {
  obtenerTodos: async () => {
    const { data } = await api.get(recurso);
    return data;
  },

  obtenerPorId: async (id) => {
    const { data } = await api.get(`${recurso}/${id}`);
    return data;
  },

  crear: async (universidad) => {
    const { data } = await api.post(recurso, universidad);
    return data;
  },

  actualizar: async (id, universidad) => {
    await api.put(`${recurso}/${id}`, universidad);
  },

  eliminar: async (id) => {
    await api.delete(`${recurso}/${id}`);
  },
};