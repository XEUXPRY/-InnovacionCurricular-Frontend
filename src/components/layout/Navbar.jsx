import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, LogIn, LogOut, User } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';

const Navbar = () => {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const { usuario, esAdministrador, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const enlaces = [
    { to: '/', label: 'Inicio' },
    { to: '/servicios', label: 'Servicios' },
    { to: '/soporte', label: 'Soporte' },
    { to: '/contacto', label: 'Contacto' },
    { to: '/nosotros', label: 'Nosotros' },
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-usb-500 rounded-lg flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-sm tracking-tight">USB</span>
            </div>
            <div className="hidden sm:block">
              <div className="font-bold text-gray-900 leading-tight text-sm">
                Innovación Curricular
              </div>
              <div className="text-xs text-gray-500 leading-tight">
                Universidad de San Buenaventura
              </div>
            </div>
          </Link>

          {/* Enlaces desktop */}
          <div className="hidden md:flex items-center gap-6">
            {enlaces.map((enlace) => (
              <NavLink
                key={enlace.to}
                to={enlace.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-usb-600'
                      : 'text-gray-700 hover:text-usb-600'
                  }`
                }
              >
                {enlace.label}
              </NavLink>
            ))}
            {isAuthenticated && esAdministrador && (
              <>
                <NavLink
                  to="/admin"
                  className="text-sm font-medium transition-colors text-gray-700 hover:text-usb-600"
                >
                  Panel Admin
                </NavLink>
                <div className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors group">
                  <User size={18} className="text-gray-500 group-hover:text-usb-600" />
                  <span className="text-sm font-medium text-gray-800 group-hover:text-usb-700">
                    {usuario?.nombreCompleto || 'Usuario'}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-1 text-sm font-medium text-usb-600 hover:text-usb-700 hover:underline transition-colors p-1"
                  >
                    <LogOut size={16} /> Cerrar sesión
                  </button>
                </div>
              </>
            )}

            {!isAuthenticated && (
              <Link
                to="/login"
                className="inline-flex items-center gap-2 bg-usb-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-usb-600 transition-colors shadow-sm"
              >
                <LogIn size={16} />
                Iniciar sesión
              </Link>
            )}
          </div>

          {/* Botón menú móvil */}
          <button
            className="md:hidden p-2 text-gray-700"
            onClick={() => setMenuAbierto(!menuAbierto)}
            aria-label="Abrir menú"
          >
            {menuAbierto ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Menú móvil */}
        {menuAbierto && (
          <div className="md:hidden pb-4 flex flex-col gap-2 border-t border-gray-100 pt-4">
            {enlaces.map((enlace) => (
              <NavLink
                key={enlace.to}
                to={enlace.to}
                onClick={() => setMenuAbierto(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium ${
                    isActive
                      ? 'bg-usb-50 text-usb-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`
                }
              >
                {enlace.label}
              </NavLink>
            ))}
            {isAuthenticated && esAdministrador && (
              <>
                <NavLink
                  to="/admin"
                  onClick={() => setMenuAbierto(false)}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-usb-600"
                >
                  Panel Admin
                </NavLink>
                <div className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors group">
                  <User size={18} className="text-gray-500 group-hover:text-usb-600" />
                  <span className="text-sm font-medium text-gray-800 group-hover:text-usb-700">
                    {usuario?.nombreCompleto || 'Usuario'}
                  </span>
                  <button
                    onClick={() => {
                      setMenuAbierto(false);
                      handleLogout();
                    }}
                    className="flex items-center gap-1 text-sm font-medium text-usb-600 hover:text-usb-700 hover:underline transition-colors p-1"
                  >
                    <LogOut size={16} /> Cerrar sesión
                  </button>
                </div>
              </>
            )}

            {!isAuthenticated && (
              <Link
                to="/login"
                onClick={() => setMenuAbierto(false)}
                className="inline-flex items-center justify-center gap-2 bg-usb-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-usb-600 transition-colors"
              >
                <LogIn size={16} />
                Iniciar sesión
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;