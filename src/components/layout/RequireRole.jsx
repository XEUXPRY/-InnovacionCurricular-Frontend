import { Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const RequireRole = ({ children, rolRequerido = 'Administrador' }) => {
  const { esAdministrador, cargando } = useAuth();

  if (cargando) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-usb-500"></div>
      </div>
    );
  }

  const tieneRol = rolRequerido === 'Administrador' ? esAdministrador : true;

  if (!tieneRol) {
    return <Navigate to="/admin" replace />;
  }

  return children;
};

export default RequireRole;