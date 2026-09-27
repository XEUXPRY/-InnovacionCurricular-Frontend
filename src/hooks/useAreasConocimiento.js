import { useState, useEffect, useCallback } from 'react';
import { areasConocimientoService } from '../services/areasConocimiento';

export const useAreasConocimiento = () => {
  const [areas, setAreas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await areasConocimientoService.obtenerTodos();
      setAreas(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Error al cargar');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { areas, cargando, error, recargar: cargar };
};