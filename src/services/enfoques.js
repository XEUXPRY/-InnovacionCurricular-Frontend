import api from './api';

const recurso = '/enfoques';

export const enfoquesService = {
  obtenerTodos: async () => {
    const { data } = await api.get(recurso);
    return data;
  },

  obtenerPorId: async (id) => {
    const { data } = await api.get(`${recurso}/${id}`);
    return data;
  },

  crear: async (enfoque) => {
    const { data } = await api.post(recurso, enfoque);
    return data;
  },

  actualizar: async (id, enfoque) => {
    await api.put(`${recurso}/${id}`, enfoque);
  },

  eliminar: async (id) => {
    await api.delete(`${recurso}/${id}`);
  },
};