import { X } from 'lucide-react';
import { useEffect } from 'react';

const Modal = ({
  abierto,
  onCerrar,
  titulo,
  children,
  tamaño = 'md',
  cerrarAlClickFuera = true,
}) => {
  // Cerrar con tecla Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && abierto) onCerrar();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [abierto, onCerrar]);

  // Bloquear scroll del body cuando está abierto
  useEffect(() => {
    if (abierto) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [abierto]);

  if (!abierto) return null;

  const tamaños = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  const handleFondoClick = (e) => {
    if (cerrarAlClickFuera && e.target === e.currentTarget) {
      onCerrar();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={handleFondoClick}
    >
      <div
        className={`bg-white rounded-xl shadow-xl w-full ${tamaños[tamaño]} max-h-[90vh] flex flex-col`}
      >
        {/* Cabecera */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="font-semibold text-lg text-gray-900">{titulo}</h3>
          <button
            onClick={onCerrar}
            className="p-1 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
            aria-label="Cerrar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Contenido */}
        <div className="p-6 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;