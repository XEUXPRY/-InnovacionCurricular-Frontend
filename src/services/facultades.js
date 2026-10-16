import api from './api';

const recurso = '/facultades';

export const facultadesService = {
  obtenerTodos: async () => {
    const { data } = await api.get(recurso);
    return data;
  },

  obtenerPorId: async (id) => {
    const { data } = await api.get(`${recurso}/${id}`);
    return data;
  },

  crear: async (facultad) => {
    const { data } = await api.post(recurso, facultad);
    return data;
  },

  actualizar: async (id, facultad) => {
    await api.put(`${recurso}/${id}`, facultad);
  },

  eliminar: async (id) => {
    await api.delete(`${recurso}/${id}`);
  },
};