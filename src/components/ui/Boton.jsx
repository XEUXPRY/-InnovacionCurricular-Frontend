const Boton = ({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  onClick,
  disabled = false,
  className = '',
  icono: Icono,
  ...props
}) => {
  const variantes = {
    primary: 'bg-usb-500 text-white hover:bg-usb-600 focus:ring-usb-300',
    secondary: 'bg-gray-100 text-gray-800 hover:bg-gray-200 focus:ring-gray-300',
    outline: 'border border-usb-500 text-usb-600 hover:bg-usb-50 focus:ring-usb-200',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-300',
    ghost: 'text-gray-700 hover:bg-gray-100 focus:ring-gray-200',
  };

  const tamaños = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center gap-2 rounded-lg font-medium
        transition-colors focus:outline-none focus:ring-2 disabled:opacity-50
        disabled:cursor-not-allowed
        ${variantes[variant]}
        ${tamaños[size]}
        ${className}
      `}
      {...props}
    >
      {Icono && <Icono size={size === 'sm' ? 14 : size === 'lg' ? 20 : 16} />}
      {children}
    </button>
  );
};

export default Boton;