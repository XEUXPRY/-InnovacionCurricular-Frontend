import { useState, useEffect, useCallback } from 'react';
import { docentesService } from '../services/docentes';

export const useDocentes = () => {
  const [docentes, setDocentes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await docentesService.obtenerTodos();
      setDocentes(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Error al cargar');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { docentes, cargando, error, recargar: cargar };
};