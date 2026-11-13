import { useState, useEffect } from 'react';
import { useUsuarios } from '../../../hooks/useUsuarios';
import { Boton, Input, Modal, Alerta } from '../../../components/ui';
import { Trash, Edit2, Plus } from 'lucide-react';
import { usuariosService } from '../../../services/usuarios';

const ListaUsuarios = () => {
  const { items: usuarios, cargando, error, recargar } = useUsuarios();
  const [modalAbierto, setModalAbierto] = useState(false);
  const [esEdicion, setEsEdicion] = useState(false);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);
  const [confirmarEliminar, setConfirmarEliminar] = useState(null);
  const [mensaje, setMensaje] = useState(null);
  const eliminarUsuario = async (id) => {
    try {
      await usuariosService.eliminar(id);
      setMensaje({ tipo: 'success', texto: 'Usuario eliminado correctamente' });
      recargar();
    } catch (err) {
      setMensaje({ tipo: 'error', texto: 'No se pudo eliminar el usuario' });
    } finally {
      setConfirmarEliminar(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gestión de Usuarios</h2>
          <p className="text-gray-600">Administra los usuarios del sistema</p>
        </div>
        <div className="flex gap-2">
          <Boton onClick={recargar} variant="outline" size="sm">
            Refrescar
          </Boton>
          <Boton
            onClick={() => {
              setEsEdicion(false);
              setUsuarioSeleccionado(null);
              setModalAbierto(true);
            }}
            variant="primary"
            size="sm"
            icono={Plus}
          >
            Nuevo Usuario
          </Boton>
        </div>
      </div>

      {mensaje && (
        <Alerta tipo={mensaje.tipo} onCerrar={() => setMensaje(null)}>
          {mensaje.texto}
        </Alerta>
      )}

      {error && (
        <Alerta tipo="error" onCerrar={() => setError(null)}>
          {error}
        </Alerta>
      )}

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-sm font-semibold text-gray-700">Usuario</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-700">Nombre Completo</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-700">Correo</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-700 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {cargando ? (
              <tr>
                <td colSpan="4" className="px-6 py-10 text-center text-gray-500">
                  Cargando usuarios...
                </td>
              </tr>
            ) : usuarios.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-6 py-10 text-center text-gray-500">
                  No hay usuarios registrados.
                </td>
              </tr>
            ) : (
              usuarios.map((usuario) => (
                <tr key={usuario.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                    {usuario.username}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {usuario.nombreCompleto || '—'}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {usuario.email}
                  </td>
                  <td className="px-6 py-4 text-right text-sm">
                    <Boton
                      onClick={() => {
                        setEsEdicion(true);
                        setUsuarioSeleccionado(usuario);
                        setModalAbierto(true);
                      }}
                      variant="outline"
                      size="sm"
                      icono={Edit2}
                    />
                    <Boton
                      onClick={() => setConfirmarEliminar(usuario.id)}
                      variant="danger"
                      size="sm"
                      icono={Trash}
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {/* Modal de formulario */}
      <Modal
        abierto={modalAbierto}
        onCerrar={() => setModalAbierto(false)}
        titulo={esEdicion ? 'Editar Usuario' : 'Nuevo Usuario'}
        tamaño="md"
      >
        <FormUsuario
          esEdicion={esEdicion}
          usuario={usuarioSeleccionado}
          onGuardar={() => {
            setModalAbierto(false);
            recargar();
          }}
        />
      </Modal>

      {/* Modal de confirmación eliminación */}
      {confirmarEliminar && (
        <Modal
          abierto
          onCerrar={() => setConfirmarEliminar(null)}
          titulo="Confirmar eliminación"
          tamaño="sm"
        >
          <p className="mb-6">¿Estás seguro de que deseas eliminar este usuario?</p>
          <div className="flex justify-end gap-2">
            <Boton
              onClick={() => setConfirmarEliminar(null)}
              variant="ghost"
              size="sm"
            >
              Cancelar
            </Boton>
            <Boton
              onClick={() => eliminarUsuario(confirmarEliminar)}
              variant="danger"
              size="sm"
            >
              Eliminar
            </Boton>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default ListaUsuarios;

const FormUsuario = ({ esEdicion, usuario, onGuardar }) => {
  const [form, setForm] = useState({
    username: usuario?.username || '',
    password: usuario?.password || '',
    email: usuario?.email || '',
    nombreCompleto: usuario?.nombreCompleto || '',
  });
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);

  const validar = () => {
    const e = {};
    if (!form.username.trim()) e.username = 'El usuario es obligatorio';
    if (!form.password.trim()) e.password = 'La contraseña es obligatoria';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) e.email = 'El correo es obligatorio';
    else if (!emailRegex.test(form.email)) e.email = 'Correo inválido';
    if (!form.nombreCompleto.trim()) e.nombreCompleto = 'El nombre completo es obligatorio';
    setErrores(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrores({ ...errores, [e.target.name]: '' });
    setErrorServidor(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorServidor(null);
    if (!validar()) return;
    setGuardando(true);
    try {
      if (esEdicion && usuario?.id) {
        await usuariosService.actualizar(usuario.id, form);
      } else {
        await usuariosService.crear(form);
      }
      onGuardar();
    } catch (err) {
      setErrorServidor(err.response?.data?.message || err.message || 'Error al guardar');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errorServidor && (
        <Alerta tipo="error" onCerrar={() => setErrorServidor(null)}>
          {errorServidor}
        </Alerta>
      )}
      <Input
        label="Nombre de usuario"
        name="username"
        type="text"
        value={form.username}
        onChange={handleChange}
        placeholder="Ej: jperez"
        error={errores.username}
        required
        disabled={guardando}
      />
      <Input
        label="Contraseña"
        name="password"
        type="password"
        value={form.password}
        onChange={handleChange}
        placeholder="••••••••"
        error={errores.password}
        required
        disabled={guardando}
      />
      <Input
        label="Correo electrónico"
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        placeholder="ejemplo@usb.edu.co"
        error={errores.email}
        required
        disabled={guardando}
      />
      <Input
        label="Nombre completo"
        name="nombreCompleto"
        type="text"
        value={form.nombreCompleto}
        onChange={handleChange}
        placeholder="Ej: Juan Pérez Gómez"
        error={errores.nombreCompleto}
        required
        disabled={guardando}
      />
      <Boton type="submit" variant="primary" size="md" disabled={guardando} className="w-full">
        {guardando ? 'Guardando...' : esEdicion ? 'Actualizar' : 'Crear Usuario'}
      </Boton>
    </form>
  );
};