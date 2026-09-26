import { useState, useEffect, useCallback } from 'react';
import { enfoquesService } from '../services/enfoques';

export const useEnfoques = () => {
  const [enfoques, setEnfoques] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await enfoquesService.obtenerTodos();
      setEnfoques(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Error al cargar');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { enfoques, cargando, error, recargar: cargar };
};