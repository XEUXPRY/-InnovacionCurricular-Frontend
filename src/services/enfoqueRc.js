import api from './api';

const recurso = '/EnfoqueRcs';

export const enfoqueRcService = {
  obtenerTodos: async () => {
    const { data } = await api.get(recurso);
    return data;
  },

  crear: async (enfoque, registroCalificado) => {
    const { data } = await api.post(recurso, null, { 
      params: { enfoque, registroCalificado } 
    });
    return data;
  },

  eliminar: async (enfoque, registroCalificado) => {
    await api.delete(`${recurso}/${enfoque}/${registroCalificado}`);
  },
};