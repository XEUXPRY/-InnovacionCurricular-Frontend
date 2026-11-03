import api from './api';
const recurso = '/ProgramaPes';

export const programaPeService = {
  obtenerTodos: async () => { const { data } = await api.get(recurso); return data; },
  obtenerPorIds: async (programa, practicaEstrategia) => {
    const { data } = await api.get(`${recurso}/${programa}/${practicaEstrategia}`);
    return data;
  },
  obtenerPorPrograma: async (programa) => {
    const { data } = await api.get(`${recurso}/programa/${programa}`);
    return data;
  },
  obtenerPorPracticaEstrategia: async (practicaEstrategia) => {
    const { data } = await api.get(`${recurso}/practica-estrategia/${practicaEstrategia}`);
    return data;
  },
  crear: async (programa, practicaEstrategia) => {
    const { data } = await api.post(recurso, null, { params: { programa, practicaEstrategia } });
    return data;
  },
  eliminar: async (programa, practicaEstrategia) => {
    await api.delete(`${recurso}/${programa}/${practicaEstrategia}`);
  },
};
