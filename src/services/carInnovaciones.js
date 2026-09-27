import api from './api';

const recurso = '/carinnovaciones';

export const carInnovacionesService = {
  obtenerTodos: async () => {
    const { data } = await api.get(recurso);
    return data;
  },

  obtenerPorId: async (id) => {
    const { data } = await api.get(`${recurso}/${id}`);
    return data;
  },

  crear: async (carInnovacion) => {
    const { data } = await api.post(recurso, carInnovacion);
    return data;
  },

  actualizar: async (id, carInnovacion) => {
    await api.put(`${recurso}/${id}`, carInnovacion);
  },

  eliminar: async (id) => {
    await api.delete(`${recurso}/${id}`);
  },
};