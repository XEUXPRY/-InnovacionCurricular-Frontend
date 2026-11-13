import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const RequireRole = ({ rolRequerido }) => {
  const { usuario, isAuthenticated, cargando } = useAuth();

  if (cargando) return <div className="p-8 text-center text-gray-500">Validando permisos...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  // Convertimos a minúsculas para evitar errores de tipeo (Admin vs admin)
  const rolUsuario = usuario?.rol?.toLowerCase() || '';
  const esAdmin = rolUsuario === 'admin' || rolUsuario === 'administrador';

  if (rolRequerido === 'Admin' && !esAdmin) {
    return <Navigate to="/admin" replace />;
  }

  return <Outlet />;
};

export default RequireRole;