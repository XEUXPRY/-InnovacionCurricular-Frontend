import api from './api';

const recurso = '/registrocalificados';

export const registroCalificadosService = {
  obtenerTodos: async () => {
    const { data } = await api.get(recurso);
    return data;
  },

  obtenerPorCodigo: async (codigo) => {
    const { data } = await api.get(`${recurso}/${codigo}`);
    return data;
  },

  crear: async (registro) => {
    const { data } = await api.post(recurso, registro);
    return data;
  },

  actualizar: async (codigo, registro) => {
    await api.put(`${recurso}/${codigo}`, registro);
  },

  eliminar: async (codigo) => {
    await api.delete(`${recurso}/${codigo}`);
  },
};