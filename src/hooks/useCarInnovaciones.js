import { useState, useEffect, useCallback } from 'react';
import { carInnovacionesService } from '../services/carInnovaciones';

export const useCarInnovaciones = () => {
  const [carInnovaciones, setCarInnovaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await carInnovacionesService.obtenerTodos();
      setCarInnovaciones(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Error al cargar');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { carInnovaciones, cargando, error, recargar: cargar };
};