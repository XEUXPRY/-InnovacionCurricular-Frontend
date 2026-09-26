import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/corporativas/Home';
import Servicios from './pages/corporativas/Servicios';
import Soporte from './pages/corporativas/Soporte';
import Contacto from './pages/corporativas/Contacto';
import Nosotros from './pages/corporativas/Nosotros';
import Login from './pages/auth/Login';
import Dashboard from './pages/admin/Dashboard';
import ListaEnfoques from './pages/admin/enfoques/ListaEnfoques';   // ← NUEVO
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
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;