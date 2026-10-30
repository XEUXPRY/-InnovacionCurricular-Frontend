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
import ListaUniversidades from './pages/admin/universidades/ListaUniversidades';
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
          <Route
            path="admin"
            element={
              <RequireAuth>
                <Dashboard />
              </RequireAuth>
            }
          />
          <Route path="admin/enfoques" element={<RequireAuth><ListaEnfoques /></RequireAuth>} />   {/* ← NUEVO */}
          <Route path="admin/practicas-estrategias" element={<RequireAuth><ListaPracticas /></RequireAuth>} />
          <Route path="admin/areas-conocimiento" element={<RequireAuth><ListaAreas /></RequireAuth>} />
          <Route path="admin/universidades" element={<RequireAuth><ListaUniversidades /></RequireAuth>} />
          <Route path="admin/aspectos-normativos" element={<RequireAuth><ListaAspectos /></RequireAuth>} />
          <Route path="admin/car-innovacion" element={<RequireAuth><ListaCarInnovaciones /></RequireAuth>} />
          <Route path="admin/aliados" element={<RequireAuth><ListaAliados /></RequireAuth>} />
          <Route path="admin/facultades" element={<RequireAuth><ListaFacultades /></RequireAuth>} />
          <Route path="admin/programas" element={<RequireAuth><ListaProgramas /></RequireAuth>} />
          <Route path="admin/acreditaciones" element={<RequireAuth><ListaAcreditaciones /></RequireAuth>} />
          <Route path="admin/registro-calificados" element={<RequireAuth><ListaRegistroCalificados /></RequireAuth>} />
          <Route path="admin/activ-academicas" element={<RequireAuth><ListaActivAcademicas /></RequireAuth>} />
          <Route path="admin/pasantias" element={<RequireAuth><ListaPasantias /></RequireAuth>} />
          <Route path="admin/premios" element={<RequireAuth><ListaPremios /></RequireAuth>} />
          <Route
            path="admin/roles"
            element={
              <RequireAuth>
                <RequireRole rolRequerido="Administrador">
                  <ListaRoles />
                </RequireRole>
              </RequireAuth>
            }
          />
          <Route
            path="admin/usuarios"
            element={
              <RequireAuth>
                <RequireRole rolRequerido="Administrador">
                  <ListaUsuarios />
                </RequireRole>
              </RequireAuth>
            }
          />
          <Route
            path="admin/rol-usuarios"
            element={
              <RequireAuth>
                <RequireRole rolRequerido="Administrador">
                  <ListaRolUsuarios />
                </RequireRole>
              </RequireAuth>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;