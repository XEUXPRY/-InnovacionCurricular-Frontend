import api from './api';
const recurso = '/Roles'; // Ojo: A veces ASP.NET requiere la mayúscula inicial aquí

export const rolesService = {
  obtenerTodos: async () => { 
    const { data } = await api.get(recurso); 
    return data; 
  },
  
  obtenerPorId: async (id) => { 
    const { data } = await api.get(`${recurso}/${id}`); 
    return data; 
  },
  
  crear: async (rol) => {
    // ✅ Enviamos por Query Params porque el backend usa [FromQuery]
    const { data } = await api.post(recurso, null, { params: rol }); 
    return data;
  }, // 👈 Faltaba esta coma
  
  actualizar: async (id, rol) => { 
    // ✅ Asumimos que el PUT también usa Query Params
    const { data } = await api.put(`${recurso}/${id}`, null, { params: rol }); 
    return data; 
  },
  
  eliminar: async (id) => { 
    await api.delete(`${recurso}/${id}`); 
  },
};