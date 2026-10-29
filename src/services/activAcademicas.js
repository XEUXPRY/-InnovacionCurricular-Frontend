import api from './api';

const recurso = '/activacademicas';

export const activAcademicasService = {
  obtenerTodos: async () => {
    const { data } = await api.get(recurso);
    return data;
  },

  obtenerPorId: async (id) => {
    const { data } = await api.get(`${recurso}/${id}`);
    return data;
  },

  crear: async (entidad) => {
    const { data } = await api.post(recurso, entidad);
    return data;
  },

  actualizar: async (id, entidad) => {
    await api.put(`${recurso}/${id}`, entidad);
  },

  eliminar: async (id) => {
    await api.delete(`${recurso}/${id}`);
  },
};