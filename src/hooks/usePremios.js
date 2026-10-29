import { useState, useEffect, useCallback } from 'react';
import { premiosService } from '../services/premios';

export const usePremios = () => {
  const [premios, setPremios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await premiosService.obtenerTodos();
      setPremios(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Error al cargar');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { premios, cargando, error, recargar: cargar };
};