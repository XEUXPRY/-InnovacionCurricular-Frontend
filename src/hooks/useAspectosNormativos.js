import { useState, useEffect, useCallback } from 'react';
import { aspectosNormativosService } from '../services/aspectosNormativos';

export const useAspectosNormativos = () => {
  const [aspectos, setAspectos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await aspectosNormativosService.obtenerTodos();
      setAspectos(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Error al cargar');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { aspectos, cargando, error, recargar: cargar };
};