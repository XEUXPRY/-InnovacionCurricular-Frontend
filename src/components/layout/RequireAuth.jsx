import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const RequireAuth = () => {
  const { isAuthenticated, cargando } = useAuth();

  // 👇 ESTO ES VITAL: Si está cargando, no redirigimos, mostramos un mensaje
  if (cargando) return <div className="p-8 text-center text-gray-500">Validando sesión...</div>;

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return <Outlet />;
};

export default RequireAuth;