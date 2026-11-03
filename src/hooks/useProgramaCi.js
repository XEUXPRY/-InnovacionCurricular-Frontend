import { useState, useEffect, useCallback } from 'react';
import { programaCiService } from '../services/programaCi';

export const useProgramaCi = () => {
  // Inicializado como arreglo vacío para evitar el error de .length
  const [asignaciones, setAsignaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await programaCiService.obtenerTodos();
      setAsignaciones(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Error al cargar');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { asignaciones, cargando, error, recargar: cargar };
};