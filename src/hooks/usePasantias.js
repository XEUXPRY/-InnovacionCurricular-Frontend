import { useState, useEffect, useCallback } from 'react';
import { pasantiasService } from '../services/pasantias';

export const usePasantias = () => {
  const [pasantias, setPasantias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await pasantiasService.obtenerTodos();
      setPasantias(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Error al cargar');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { pasantias, cargando, error, recargar: cargar };
};