import api from './api';

const recurso = '/pasantias';

export const pasantiasService = {
  obtenerTodos: async () => {
    const { data } = await api.get(recurso);
    return data;
  },

  obtenerPorId: async (id) => {
    const { data } = await api.get(`${recurso}/${id}`);
    return data;
  },

  crear: async (pasantia) => {
    const { data } = await api.post(recurso, pasantia);
    return data;
  },

  actualizar: async (id, pasantia) => {
    await api.put(`${recurso}/${id}`, pasantia);
  },

  eliminar: async (id) => {
    await api.delete(`${recurso}/${id}`);
  },
};