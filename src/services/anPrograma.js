import api from './api';

const recurso = '/AnProgramas';

export const anProgramaService = {
  obtenerTodos: async () => {
    const { data } = await api.get(recurso);
    return data;
  },

  crear: async (aspectoNormativo, programa) => {
    // Usamos params porque el backend usa [FromQuery]
    const { data } = await api.post(recurso, null, { 
      params: { aspectoNormativo, programa } 
    });
    return data;
  },

  eliminar: async (aspectoNormativo, programa) => {
    // Route Params
    await api.delete(`${recurso}/${aspectoNormativo}/${programa}`);
  },
};