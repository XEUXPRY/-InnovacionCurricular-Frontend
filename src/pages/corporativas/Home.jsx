import { Link } from 'react-router-dom';
import { ArrowRight, Database, ShieldCheck, BarChart3, BookOpen } from 'lucide-react';
import Boton from '../../components/ui/Boton';

const Home = () => {
  const servicios = [
    {
      icono: Database,
      titulo: 'Gestión de catálogos',
      descripcion:
        'Administra áreas de conocimiento, enfoques pedagógicos, prácticas y estrategias institucionales.',
    },
    {
      icono: BookOpen,
      titulo: 'Estructura académica',
      descripcion:
        'Registra universidades, sedes, facultades y programas académicos de la institución.',
    },
    {
      icono: ShieldCheck,
      titulo: 'Aspectos normativos',
      descripcion:
        'Controla leyes, decretos y resoluciones aplicables a los programas académicos.',
    },
    {
      icono: BarChart3,
      titulo: 'Reportes y dashboard',
      descripcion:
        'Consulta indicadores clave con gráficos y análisis de información consolidada.',
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-usb-50 via-white to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-usb-100 text-usb-700 px-3 py-1 rounded-full text-xs font-medium mb-6">
              <span className="w-2 h-2 bg-usb-500 rounded-full"></span>
              Módulo de Innovación Curricular
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Sistema de gestión del{' '}
              <span className="text-usb-500">conocimiento universitario</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl">
              Plataforma para administrar la estructura académica de la Universidad
              de San Buenaventura: programas, acreditaciones, enfoques pedagógicos,
              aspectos normativos y alianzas institucionales.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/login">
                <Boton variant="primary" size="lg" icono={ArrowRight}>
                  Iniciar sesión
                </Boton>
              </Link>
              <Link to="/servicios">
                <Boton variant="outline" size="lg">
                  Ver servicios
                </Boton>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios destacados */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              ¿Qué puedes gestionar?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              El módulo cubre los procesos clave de la innovación curricular en la institución.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicios.map((servicio) => {
              const Icono = servicio.icono;
              return (
                <div
                  key={servicio.titulo}
                  className="p-6 rounded-xl border border-gray-200 hover:border-usb-300 hover:shadow-lg transition-all bg-white"
                >
                  <div className="w-12 h-12 bg-usb-100 rounded-lg flex items-center justify-center mb-4">
                    <Icono className="text-usb-600" size={24} />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {servicio.titulo}
                  </h3>
                  <p className="text-sm text-gray-600">{servicio.descripcion}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;