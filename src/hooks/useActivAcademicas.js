import { useState, useEffect, useCallback } from 'react';
import { activAcademicasService } from '../services/activAcademicas';

export const useActivAcademicas = () => {
  const [items, setItems] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await activAcademicasService.obtenerTodos();
      setItems(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Error al cargar');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { items, cargando, error, recargar: cargar };
};