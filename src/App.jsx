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
import NotFound from './pages/NotFound';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="servicios" element={<Servicios />} />
          <Route path="soporte" element={<Soporte />} />
          <Route path="contacto" element={<Contacto />} />
          <Route path="nosotros" element={<Nosotros />} />
          <Route path="login" element={<Login />} />
          <Route path="admin" element={<Dashboard />} />
          <Route path="admin/enfoques" element={<ListaEnfoques />} />   {/* ← NUEVO */}
          <Route path="admin/practicas-estrategias" element={<ListaPracticas />} />
          <Route path="admin/areas-conocimiento" element={<ListaAreas />} />
          <Route path="admin/universidades" element={<ListaUniversidades />} />
          <Route path="admin/aspectos-normativos" element={<ListaAspectos />} />
          <Route path="admin/car-innovacion" element={<ListaCarInnovaciones />} />
          <Route path="admin/aliados" element={<ListaAliados />} />
          <Route path="admin/facultades" element={<ListaFacultades />} />
          <Route path="admin/programas" element={<ListaProgramas />} />
          <Route path="admin/acreditaciones" element={<ListaAcreditaciones />} />
          <Route path="admin/registro-calificados" element={<ListaRegistroCalificados />} />
          <Route path="admin/activ-academicas" element={<ListaActivAcademicas />} />
          <Route path="admin/pasantias" element={<ListaPasantias />} />
          <Route path="admin/premios" element={<ListaPremios />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;