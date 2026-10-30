import { useState, useEffect, useCallback } from 'react';
import { authService } from '../services/auth';

const TOKEN_KEY = 'usb_token';
const USER_KEY = 'usb_usuario';

export const useAuth = () => {
  const [usuario, setUsuario] = useState(null);
  const [token, setToken] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const tokenGuardado = localStorage.getItem(TOKEN_KEY);
    const usuarioGuardado = localStorage.getItem(USER_KEY);
    if (tokenGuardado && usuarioGuardado) {
      setToken(tokenGuardado);
      setUsuario(JSON.parse(usuarioGuardado));
    }
    setCargando(false);
  }, []);

  const login = useCallback(async (credentials) => {
    setCargando(true);
    setError(null);
    try {
      const data = await authService.login(credentials);
      
      // 👇 ADAPTAMOS LA RESPUESTA A LOS DATOS REALES DE TU BACKEND
      const usuarioData = {
        nombreCompleto: data.nombreCompleto,
        rol: data.rol
      };

      localStorage.setItem(TOKEN_KEY, data.token);
      localStorage.setItem(USER_KEY, JSON.stringify(usuarioData));
      
      setToken(data.token);
      setUsuario(usuarioData);
      return data;
    } catch (err) {
      const mensaje = err.response?.data?.message || err.message || 'Error al iniciar sesión';
      setError(mensaje);
      throw err; // Lanza el error para que el Login lo atrape
    } finally {
      setCargando(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUsuario(null);
    setError(null);
  }, []);

  return {
    usuario,
    token,
    cargando,
    error,
    login,
    logout,
    isAuthenticated: !!token,
    esAdministrador: ['administrador', 'admin'].includes(usuario?.rol?.toLowerCase()),
  };
};