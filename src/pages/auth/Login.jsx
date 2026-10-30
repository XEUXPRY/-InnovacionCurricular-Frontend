import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Input from '../../components/ui/Input';
import Boton from '../../components/ui/Boton';
import Alerta from '../../components/ui/Alerta';

const Login = () => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [errorServidor, setErrorServidor] = useState(null);
  const [guardando, setGuardando] = useState(false);
  
  // 👇 Traemos también 'error' del hook para mostrarlo
  const { login, error } = useAuth(); 
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrorServidor(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorServidor(null);
    setGuardando(true);
    try {
      await login({ username: form.username, password: form.password });
      // 👇 Eliminamos el 'if' porque si el login tiene éxito, pasamos directo
      navigate('/admin'); 
    } catch (err) {
      // Aquí capturamos el error para mostrarlo en la alerta roja
      setErrorServidor(error || 'Credenciales incorrectas');
    } finally {
      setGuardando(false);
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-xl shadow-xl p-8 md:p-10 border border-gray-100">
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-usb-500 rounded-lg flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-lg">USB</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Iniciar sesión</h1>
            <p className="text-gray-600 mt-2">
              Innovación Curricular - Universidad de San Buenaventura
            </p>
          </div>

          {errorServidor && (
            <Alerta tipo="error" onCerrar={() => setErrorServidor(null)}>
              {errorServidor}
            </Alerta>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Usuario"
              name="username"
              type="text"
              value={form.username}
              onChange={handleChange}
              placeholder="Ingresa tu usuario"
              required
              disabled={guardando}
            />
            <Input
              label="Contraseña"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Ingresa tu contraseña"
              required
              disabled={guardando}
            />
            <Boton
              type="submit"
              variant="primary"
              size="lg"
              disabled={guardando}
              className="w-full"
            >
              {guardando ? 'Iniciando sesión...' : 'Iniciar sesión'}
            </Boton>
          </form>

          <p className="text-center text-sm text-gray-600 mt-6">
            ¿No tienes cuenta?{' '}
            <a href="#" className="text-usb-600 hover:text-usb-700 font-medium">
              Contacta al administrador
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;