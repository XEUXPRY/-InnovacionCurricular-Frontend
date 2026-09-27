import api from './api';

const recurso = '/areasconocimiento';

export const areasConocimientoService = {
  obtenerTodos: async () => {
    const { data } = await api.get(recurso);
    return data;
  },

  obtenerPorId: async (id) => {
    const { data } = await api.get(`${recurso}/${id}`);
    return data;
  },

  crear: async (area) => {
    const { data } = await api.post(recurso, area);
    return data;
  },

  actualizar: async (id, area) => {
    await api.put(`${recurso}/${id}`, area);
  },

  eliminar: async (id) => {
    await api.delete(`${recurso}/${id}`);
  },
};