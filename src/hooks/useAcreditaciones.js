import { useState, useEffect, useCallback } from 'react';
import { acreditacionesService } from '../services/acreditaciones';

export const useAcreditaciones = () => {
  const [acreditaciones, setAcreditaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await acreditacionesService.obtenerTodos();
      setAcreditaciones(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Error al cargar');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { acreditaciones, cargando, error, recargar: cargar };
};