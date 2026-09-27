const Textarea = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  error,
  required = false,
  disabled = false,
  ayuda,
  filas = 4,
  className = '',
  ...props
}) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label
          htmlFor={name}
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        rows={filas}
        className={`
          w-full px-3 py-2 rounded-lg border text-sm resize-y
          focus:outline-none focus:ring-2 transition-colors
          disabled:bg-gray-50 disabled:cursor-not-allowed
          ${
            error
              ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
              : 'border-gray-300 focus:border-usb-500 focus:ring-usb-200'
          }
        `}
        {...props}
      />

      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}

      {!error && ayuda && <p className="text-xs text-gray-500 mt-1">{ayuda}</p>}
    </div>
  );
};

export default Textarea;