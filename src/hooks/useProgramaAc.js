import { useState, useEffect, useCallback } from 'react';
import { programaAcService } from '../services/programaAc';

export const useProgramaAc = () => {
  const [asignaciones, setAsignaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await programaAcService.obtenerTodos();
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

  return { asignaciones, cargando, error, recargar: cargar };
};