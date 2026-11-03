import api from './api';

const recurso = '/AaRcs';

export const aaRcService = {
  obtenerTodos: async () => {
    const { data } = await api.get(recurso);
    return data;
  },

  crear: async (activAcademica, registroCalificado, componente, semestre) => {
    // Enviamos los 4 parámetros por la URL (FromQuery)
    const { data } = await api.post(recurso, null, { 
      params: { activAcademica, registroCalificado, componente, semestre } 
    });
    return data;
  },

  eliminar: async (activAcademica, registroCalificado) => {
    // El delete solo usa las dos llaves primarias
    await api.delete(`${recurso}/${activAcademica}/${registroCalificado}`);
  },
};