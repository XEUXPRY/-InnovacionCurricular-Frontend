import api from './api';

const recurso = '/practicasestrategias';

export const practicasEstrategiasService = {
  obtenerTodos: async () => {
    const { data } = await api.get(recurso);
    return data;
  },

  obtenerPorId: async (id) => {
    const { data } = await api.get(`${recurso}/${id}`);
    return data;
  },

  crear: async (practica) => {
    const { data } = await api.post(recurso, practica);
    return data;
  },

  actualizar: async (id, practica) => {
    await api.put(`${recurso}/${id}`, practica);
  },

  eliminar: async (id) => {
    await api.delete(`${recurso}/${id}`);
  },
};