import api from './api';

const recurso = '/Alianzas';

export const alianzasService = {
  obtenerTodos: async () => {
    const { data } = await api.get(recurso);
    return data;
  },

  crear: async (alianza) => {
    // Usamos params porque el backend espera FromQuery
    // Axios ignorará automáticamente los campos que vayan como undefined
    const { data } = await api.post(recurso, null, { params: alianza });
    return data;
  },

  eliminar: async (aliado, programa) => {
    // Route Params para el Delete
    await api.delete(`${recurso}/${aliado}/${programa}`);
  },
};