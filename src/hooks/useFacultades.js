import { useState, useEffect, useCallback } from 'react';
import { facultadesService } from '../services/facultades';

export const useFacultades = () => {
  const [facultades, setFacultades] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await facultadesService.obtenerTodos();
      setFacultades(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Error al cargar');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { facultades, cargando, error, recargar: cargar };
};