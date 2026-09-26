const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Marca */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-usb-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">USB</span>
              </div>
              <div>
                <div className="font-bold text-white text-sm leading-tight">
                  Innovación Curricular
                </div>
                <div className="text-xs text-gray-500 leading-tight">
                  Universidad de San Buenaventura
                </div>
              </div>
            </div>
            <p className="text-sm max-w-md">
              Sistema de gestión del conocimiento universitario. Administra la estructura
              académica institucional, procesos de acreditación, enfoques pedagógicos
              y alianzas institucionales.
            </p>
          </div>

          {/* Enlaces */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Navegación</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-usb-400 transition-colors">Inicio</a></li>
              <li><a href="/servicios" className="hover:text-usb-400 transition-colors">Servicios</a></li>
              <li><a href="/soporte" className="hover:text-usb-400 transition-colors">Soporte</a></li>
              <li><a href="/contacto" className="hover:text-usb-400 transition-colors">Contacto</a></li>
              <li><a href="/nosotros" className="hover:text-usb-400 transition-colors">Nosotros</a></li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Contacto</h4>
            <ul className="space-y-2 text-sm">
              <li>cristian.delrio241@usbmed.edu.co</li>
              <li>+57 (1) 234 5678</li>
              <li>Medellín, Colombia</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-xs text-center text-gray-500">
          © {new Date().getFullYear()} Universidad de San Buenaventura — Innovación Curricular.
          Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;