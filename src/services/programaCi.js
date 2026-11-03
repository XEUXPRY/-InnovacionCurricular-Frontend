import api from './api';

const recurso = '/ProgramaCis';

export const programaCiService = {
  obtenerTodos: async () => {
    const { data } = await api.get(recurso);
    return data;
  },

  crear: async (programa, carInnovacion) => {
    // Usamos params porque el backend usa [FromQuery]
    const { data } = await api.post(recurso, null, { 
      params: { programa, carInnovacion } 
    });
    return data;
  },

  eliminar: async (programa, carInnovacion) => {
    // Usamos route params porque el backend usa [HttpDelete("{programa}/{carInnovacion}")]
    await api.delete(`${recurso}/${programa}/${carInnovacion}`);
  },
};