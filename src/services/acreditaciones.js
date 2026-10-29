import api from './api';

const recurso = '/acreditaciones';

export const acreditacionesService = {
  obtenerTodos: async () => {
    const { data } = await api.get(recurso);
    return data;
  },

  obtenerPorResolucion: async (resolucion) => {
    const { data } = await api.get(`${recurso}/${resolucion}`);
    return data;
  },

  crear: async (acreditacion) => {
    const { data } = await api.post(recurso, acreditacion);
    return data;
  },

  actualizar: async (resolucion, acreditacion) => {
    await api.put(`${recurso}/${resolucion}`, acreditacion);
  },

  eliminar: async (resolucion) => {
    await api.delete(`${recurso}/${resolucion}`);
  },
};