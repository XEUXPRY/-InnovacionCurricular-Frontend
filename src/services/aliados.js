import api from './api';

const recurso = '/aliados';

export const aliadosService = {
  obtenerTodos: async () => {
    const { data } = await api.get(recurso);
    return data;
  },

  obtenerPorNit: async (nit) => {
    const { data } = await api.get(`${recurso}/${nit}`);
    return data;
  },

  crear: async (aliado) => {
    const { data } = await api.post(recurso, aliado);
    return data;
  },

  actualizar: async (nit, aliado) => {
    await api.put(`${recurso}/${nit}`, aliado);
  },

  eliminar: async (nit) => {
    await api.delete(`${recurso}/${nit}`);
  },
};