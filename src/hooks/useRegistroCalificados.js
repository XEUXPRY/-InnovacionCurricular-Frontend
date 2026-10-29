import { useState, useEffect, useCallback } from 'react';
import { registroCalificadosService } from '../services/registroCalificados';

export const useRegistroCalificados = () => {
  const [registros, setRegistros] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await registroCalificadosService.obtenerTodos();
      setRegistros(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Error al cargar');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { registros, cargando, error, recargar: cargar };
};