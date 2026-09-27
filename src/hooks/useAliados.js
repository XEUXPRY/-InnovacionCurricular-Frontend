import { useState, useEffect, useCallback } from 'react';
import { aliadosService } from '../services/aliados';

export const useAliados = () => {
  const [aliados, setAliados] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await aliadosService.obtenerTodos();
      setAliados(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Error al cargar');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { aliados, cargando, error, recargar: cargar };
};