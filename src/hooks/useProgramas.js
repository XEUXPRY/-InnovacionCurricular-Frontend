import { useState, useEffect, useCallback } from 'react';
import { programasService } from '../services/programas';

export const useProgramas = () => {
  const [programas, setProgramas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await programasService.obtenerTodos();
      setProgramas(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Error al cargar');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { programas, cargando, error, recargar: cargar };
};