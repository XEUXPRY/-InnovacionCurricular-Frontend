import { useState, useEffect, useCallback } from 'react';
import { programaPeService } from '../services/programaPe';

export const useProgramaPes = () => {
  // 👇 Aseguramos que inicia como un arreglo vacío []
  const [asignaciones, setAsignaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await programaPeService.obtenerTodos();
      setAsignaciones(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Error al cargar');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  // 👇 ESTA ES LA CLAVE: Devolvemos el nombre exacto 'asignaciones'
  return { asignaciones, cargando, error, recargar: cargar };
};