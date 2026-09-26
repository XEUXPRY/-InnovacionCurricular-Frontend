import { CheckCircle, AlertCircle, Info, XCircle, X } from 'lucide-react';

const Alerta = ({
  tipo = 'info',
  children,
  onCerrar,
  className = '',
}) => {
  const estilos = {
    success: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      text: 'text-green-800',
      icono: CheckCircle,
      iconoColor: 'text-green-500',
    },
    error: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-800',
      icono: XCircle,
      iconoColor: 'text-red-500',
    },
    warning: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      text: 'text-yellow-800',
      icono: AlertCircle,
      iconoColor: 'text-yellow-500',
    },
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-800',
      icono: Info,
      iconoColor: 'text-blue-500',
    },
  };

  const estilo = estilos[tipo];
  const Icono = estilo.icono;

  return (
    <div
      className={`flex items-start gap-3 p-4 rounded-lg border ${estilo.bg} ${estilo.border} ${estilo.text} ${className}`}
    >
      <Icono size={20} className={`flex-shrink-0 mt-0.5 ${estilo.iconoColor}`} />
      <div className="flex-1 text-sm">{children}</div>
      {onCerrar && (
        <button
          onClick={onCerrar}
          className="flex-shrink-0 p-0.5 rounded hover:bg-black/5 transition-colors"
          aria-label="Cerrar"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
};

export default Alerta;