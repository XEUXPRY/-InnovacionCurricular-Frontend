import { useState, useEffect, useCallback } from 'react';
import { practicasEstrategiasService } from '../services/practicasEstrategias';

export const usePracticasEstrategias = () => {
  const [practicas, setPracticas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await practicasEstrategiasService.obtenerTodos();
      setPracticas(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Error al cargar');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { practicas, cargando, error, recargar: cargar };
};