import api from './api';

const recurso = '/ProgramaAcs';

export const programaAcService = {
  obtenerTodos: async () => {
    const { data } = await api.get(recurso);
    return data;
  },

  // 👇 OJO: El controlador usa [HttpDelete("{programa}/{areaConocimiento}")]
  crear: async (programa, areaConocimiento) => {
    const { data } = await api.post(recurso, null, { 
      params: { programa, areaConocimiento } 
    });
    return data;
  },

  eliminar: async (programa, areaConocimiento) => {
    // Aquí enviamos los datos por la URL de ruta (Route Params)
    await api.delete(`${recurso}/${programa}/${areaConocimiento}`);
  },
};