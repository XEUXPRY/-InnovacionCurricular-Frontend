import { Link } from 'react-router-dom';
import Boton from '../../components/ui/Boton';
import { useAuth } from '../../hooks/useAuth';

const Dashboard = () => {
  const { esAdministrador } = useAuth();

  const adminItems = [
    { path: 'enfoques', titulo: 'Enfoques', desc: 'Catálogo de enfoques curriculares' },
    { path: 'practicas-estrategias', titulo: 'Prácticas y Estrategias', desc: 'Prácticas educativas y estrategias de innovación' },
    { path: 'areas-conocimiento', titulo: 'Áreas de Conocimiento', desc: 'Gran área, área y disciplina' },
    { path: 'universidades', titulo: 'Universidades', desc: 'Instituciones de educación superior' },
    { path: 'aspectos-normativos', titulo: 'Aspectos Normativos', desc: 'Resoluciones y marcos legales' },
    { path: 'car-innovacion', titulo: 'CAR Innovación', desc: 'Criterios de acreditación en innovación' },
    { path: 'aliados', titulo: 'Aliados Institucionales', desc: 'Empresas y organizaciones aliadas' },
    { path: 'facultades', titulo: 'Facultades', desc: 'Unidades académicas por universidad' },
    { path: 'programas', titulo: 'Programas Académicos', desc: 'Oferta académica por facultad' },
    { path: 'acreditaciones', titulo: 'Acreditaciones', desc: 'Registros de acreditación por programa' },
    { path: 'registro-calificados', titulo: 'Registro Calificado', desc: 'Registros de calificación por programa académico' },
    { path: 'activ-academicas', titulo: 'Actividades Académicas', desc: 'Actividades académicas y sus diseños curriculares' },
    { path: 'pasantias', titulo: 'Pasantías', desc: 'Pasantías académicas por programa' },
    { path: 'premios', titulo: 'Premios', desc: 'Premios y reconocimientos académicos por programa' },
    { path: 'programa-ac', titulo: 'Programa y area de conocimiento', desc: 'Gestión de programas académicos' },
    { path: 'programa-pe', titulo: 'Programa - Práctica/Estrategia', desc: 'Relación entre programas y prácticas' },
    { path: 'programa-ci', titulo: 'Programa - Competencia/Inteligencia', desc: 'Relación entre programas y competencias' },
    { path: 'programa-an', titulo: 'Programa - Aspecto Normativo', desc: 'Relación entre programas y aspectos normativos' },
    { path: 'enfoque-rc', titulo: 'Enfoque - Resultados de Aprendizaje', desc: 'Relación entre enfoques y resultados de aprendizaje' },
    { path: 'aa-rrc', titulo: 'Actividad - Registro Calificado', desc: 'Asignación de actividades académicas a los registros calificados por componente y semestre' },
    { path: 'Docentes', titulo: 'Docentes', desc: 'Gestión de docentes del sistema' },
    { path: 'alianzas', titulo: 'Alianzas', desc: 'Gestión de alianzas del sistema' },
    
    // 👇 AQUÍ ESTÁ LA MAGIA: Los 3 puntos (...) esparcen las tarjetas solo si es Administrador
    ...(esAdministrador ? [
      { path: 'usuarios', titulo: 'Usuarios', desc: 'Gestión de usuarios del sistema' },
      { path: 'roles', titulo: 'Roles', desc: 'Roles y permisos de acceso' },
      { path: 'rol-usuarios', titulo: 'Asignación de Roles', desc: 'Asignar roles a usuarios' }
    ] : []),
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-10">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Panel de administración</h1>
          <p className="text-lg text-gray-600">Gestión de entidades del módulo Innovación Curricular</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {adminItems.map((item) => (
          <div key={item.path} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.titulo}</h3>
            <p className="text-sm text-gray-500 mb-6">{item.desc}</p>
            <Link to={`/admin/${item.path}`}>
              <Boton variant="primary" size="sm">
                Abrir {item.titulo}
              </Boton>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;