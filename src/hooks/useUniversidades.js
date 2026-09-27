import { useState, useEffect, useCallback } from 'react';
import { universidadesService } from '../services/universidades';

export const useUniversidades = () => {
  const [universidades, setUniversidades] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await universidadesService.obtenerTodos();
      setUniversidades(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Error al cargar');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { universidades, cargando, error, recargar: cargar };
};