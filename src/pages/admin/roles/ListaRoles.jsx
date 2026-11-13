import { useState, useEffect } from 'react';
import { useRoles } from '../../../hooks/useRoles';
import { Boton, Input, Textarea, Modal, Alerta } from '../../../components/ui';
import { Trash, Edit2, Plus } from 'lucide-react';
import { rolesService } from '../../../services/roles';

const ListaRoles = () => {
  const { items: roles, cargando, error, recargar } = useRoles();
  const [modalAbierto, setModalAbierto] = useState(false);
  const [esEdicion, setEsEdicion] = useState(false);
  const [rolSeleccionado, setRolSeleccionado] = useState(null);
  const [confirmarEliminar, setConfirmarEliminar] = useState(null);
  const [mensaje, setMensaje] = useState(null);
  const eliminarRol = async (id) => {
    try {
      await rolesService.eliminar(id);
      setMensaje({ tipo: 'success', texto: 'Rol eliminado correctamente' });
      recargar();
    } catch (err) {
      setMensaje({ tipo: 'error', texto: 'No se pudo eliminar el rol' });
    } finally {
      setConfirmarEliminar(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gestión de Roles</h2>
          <p className="text-gray-600">Administra los roles de acceso del sistema</p>
        </div>
        <div className="flex gap-2">
          <Boton onClick={recargar} variant="outline" size="sm">
            Refrescar
          </Boton>
          <Boton
            onClick={() => {
              setEsEdicion(false);
              setRolSeleccionado(null);
              setModalAbierto(true);
            }}
            variant="primary"
            size="sm"
            icono={Plus}
          >
            Nuevo Rol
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
              <th className="px-6 py-3 text-sm font-semibold text-gray-700">ID</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-700">Nombre</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-700">Descripción</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-700 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {cargando ? (
              <tr>
                <td colSpan="4" className="px-6 py-10 text-center text-gray-500">
                  Cargando roles...
                </td>
              </tr>
            ) : roles.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-6 py-10 text-center text-gray-500">
                  No hay roles registrados.
                </td>
              </tr>
            ) : (
              roles.map((rol) => (
                <tr key={rol.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{rol.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-900 font-medium">{rol.nombre}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {rol.descripcion || '—'}
                  </td>
                  <td className="px-6 py-4 text-right text-sm">
                    <Boton
                      onClick={() => {
                        setEsEdicion(true);
                        setRolSeleccionado(rol);
                        setModalAbierto(true);
                      }}
                      variant="outline"
                      size="sm"
                      icono={Edit2}
                    />
                    <Boton
                      onClick={() => setConfirmarEliminar(rol.id)}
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
        titulo={esEdicion ? 'Editar Rol' : 'Nuevo Rol'}
        tamaño="md"
      >
        <FormRol
          esEdicion={esEdicion}
          rol={rolSeleccionado}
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
          <p className="mb-6">¿Estás seguro de que deseas eliminar este rol?</p>
          <div className="flex justify-end gap-2">
            <Boton
              onClick={() => setConfirmarEliminar(null)}
              variant="ghost"
              size="sm"
            >
              Cancelar
            </Boton>
            <Boton
              onClick={() => eliminarRol(confirmarEliminar)}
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

export default ListaRoles;

const FormRol = ({ esEdicion, rol, onGuardar }) => {
  const [form, setForm] = useState({ nombre: rol?.nombre || '', descripcion: rol?.descripcion || '' });
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);

  const validar = () => {
    const e = {};
    if (!form.nombre.trim()) e.nombre = 'El nombre es obligatorio';
    if (form.descripcion && form.descripcion.length > 500) e.descripcion = 'Máximo 500 caracteres';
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
      if (esEdicion && rol?.id) {
        await rolesService.actualizar(rol.id, form);
      } else {
        await rolesService.crear(form);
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
        label="Nombre del rol"
        name="nombre"
        type="text"
        value={form.nombre}
        onChange={handleChange}
        placeholder="Ej: Administrador, Consulta, Docente"
        error={errores.nombre}
        required
        disabled={guardando}
      />
      <Textarea
        label="Descripción"
        name="descripcion"
        value={form.descripcion}
        onChange={handleChange}
        filas={4}
        error={errores.descripcion}
        ayuda="Máximo 500 caracteres"
        disabled={guardando}
      />
      <Boton type="submit" variant="primary" size="md" disabled={guardando} className="w-full">
        {guardando ? 'Guardando...' : esEdicion ? 'Actualizar' : 'Crear Rol'}
      </Boton>
    </form>
  );
};