import api from './api';

const recurso = '/Docentes';

export const docentesService = {
  obtenerTodos: async () => {
    const { data } = await api.get(recurso);
    return data;
  },

  obtenerPorId: async (id) => {
    const { data } = await api.get(`${recurso}/${id}`);
    return data;
  },

  crear: async (docente) => {
    // Ojo: El backend usa [FromQuery], por eso enviamos los datos en 'params'
    const { data } = await api.post(recurso, null, { params: docente });
    return data;
  },

  actualizar: async (id, docente) => {
    // También usa [FromQuery]
    const { data } = await api.put(`${recurso}/${id}`, null, { params: docente });
    return data;
  },

  eliminar: async (id) => {
    await api.delete(`${recurso}/${id}`);
  },
};