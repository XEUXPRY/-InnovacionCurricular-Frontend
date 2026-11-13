import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/corporativas/Home';
import Servicios from './pages/corporativas/Servicios';
import Soporte from './pages/corporativas/Soporte';
import Contacto from './pages/corporativas/Contacto';
import Nosotros from './pages/corporativas/Nosotros';
import Login from './pages/auth/Login';
import Dashboard from './pages/admin/Dashboard';
import ListaPracticas from './pages/admin/practicas-estrategias/ListaPracticas';
import ListaEnfoques from './pages/admin/enfoques/ListaEnfoques'; 
import ListaAreas from './pages/admin/areas-conocimiento/ListaAreas';
import ListaUniversidades from './pages/admin/Universidades/ListaUniversidades';
import ListaAspectos from './pages/admin/aspectos-normativos/ListaAspectos';
import ListaCarInnovaciones from './pages/admin/car-innovacion/ListaCarInnovaciones';
import ListaAliados from './pages/admin/aliados/ListaAliados';
import ListaFacultades from './pages/admin/facultades/ListaFacultades';
import ListaProgramas from './pages/admin/programas/ListaProgramas';
import ListaAcreditaciones from './pages/admin/acreditaciones/ListaAcreditaciones';
import ListaRegistroCalificados from './pages/admin/registro-calificados/ListaRegistroCalificados';
import ListaActivAcademicas from './pages/admin/activ-academicas/ListaActivAcademicas';
import ListaPasantias from './pages/admin/pasantias/ListaPasantias';
import ListaPremios from './pages/admin/premios/ListaPremios';
import ListaUsuarios from './pages/admin/usuarios/ListaUsuarios';
import ListaRoles from './pages/admin/roles/ListaRoles';
import ListaRolUsuarios from './pages/admin/rol-usuarios/ListaRolUsuarios';
import NotFound from './pages/NotFound';
import { AuthProvider } from './context/AuthContext';
import RequireAuth from './components/layout/RequireAuth';
import RequireRole from './components/layout/RequireRole';
import ListaProgramaAc from './pages/admin/programa-ac/ListaProgramaAc';
import ListaProgramaPes from './pages/admin/programa-pes/ListaProgramaPes';
import ListaProgramaCi from './pages/admin/programa-ci/ListaProgramaCi';
import ListaAnPrograma from './pages/admin/an-programa/ListaAnPrograma';
import ListaEnfoqueRc from './pages/admin/enfoque-rc/ListaEnfoqueRc';
import ListaAaRc from './pages/admin/aa-rrc/ListaAaRc';
import ListaDocentes from './pages/admin/Docentes/ListaDocentes';
import ListaAlianzas from './pages/admin/alianzas/ListaAlianzas';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="servicios" element={<Servicios />} />
            <Route path="soporte" element={<Soporte />} />
            <Route path="contacto" element={<Contacto />} />
            <Route path="nosotros" element={<Nosotros />} />
            <Route path="login" element={<Login />} />
            
            {/* RUTAS PROTEGIDAS BÁSICAS (Cualquier usuario logueado) */}
            <Route element={<RequireAuth />}>
              <Route path="admin" element={<Dashboard />} />
              <Route path="admin/enfoques" element={<ListaEnfoques />} />
              <Route path="admin/practicas-estrategias" element={<ListaPracticas />} />
              <Route path="admin/areas-conocimiento" element={<ListaAreas />} />
              <Route path="admin/universidades" element={<ListaUniversidades />} />
              <Route path="admin/aspectos-normativos" element={<ListaAspectos />} />
              <Route path="admin/car-innovacion" element={<ListaCarInnovaciones />} />
              <Route path="admin/aliados" element={<ListaAliados />} />
              <Route path="admin/facultades" element={<ListaFacultades />} />
              <Route path="admin/programas" element={<ListaProgramas />} />
              <Route path="admin/programa-pe" element={<ListaProgramaPes />} />
              <Route path="admin/acreditaciones" element={<ListaAcreditaciones />} />
              <Route path="admin/registro-calificados" element={<ListaRegistroCalificados />} />
              <Route path="admin/activ-academicas" element={<ListaActivAcademicas />} />
              <Route path="admin/pasantias" element={<ListaPasantias />} />
              <Route path="admin/premios" element={<ListaPremios />} />
              <Route path="admin/programa-ac" element={<ListaProgramaAc />} />
              <Route path="admin/programa-ci" element={<ListaProgramaCi />} />
              <Route path="admin/programa-an" element={<ListaAnPrograma />} />
              <Route path="admin/enfoque-rc" element={<ListaEnfoqueRc />} />
              <Route path="admin/aa-rrc" element={<ListaAaRc />} />
              <Route path="admin/Docentes" element={<ListaDocentes />} />
              <Route path="admin/alianzas" element={<ListaAlianzas />} />
            </Route>

            {/* RUTAS EXCLUSIVAS DEL ADMINISTRADOR */}
            <Route element={<RequireRole rolRequerido="Admin" />}>
              <Route path="admin/usuarios" element={<ListaUsuarios />} />
              <Route path="admin/roles" element={<ListaRoles />} />
              <Route path="admin/rol-usuarios" element={<ListaRolUsuarios />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;