import { useState, useEffect } from 'react';
import { useRolUsuarios } from '../../../hooks/useRolUsuarios';
import { useUsuarios } from '../../../hooks/useUsuarios';
import { useRoles } from '../../../hooks/useRoles';
import { Boton, Input, Modal, Alerta } from '../../../components/ui';
import { Trash, Plus } from 'lucide-react';
import { rolUsuariosService } from '../../../services/rolUsuarios';

const ListaRolUsuarios = () => {
  const { items: asignaciones, cargando, error, recargar } = useRolUsuarios();
  const { items: usuarios, cargando: cargandoUsuarios } = useUsuarios();
  const { items: roles, cargando: cargandoRoles } = useRoles();

  const [modalAsignarAbierto, setModalAsignarAbierto] = useState(false);
  const [confirmarEliminar, setConfirmarEliminar] = useState(null);
  const [mensaje, setMensaje] = useState(null);
  const [formAsignar, setFormAsignar] = useState({ usuarioId: '', rolId: '' });
  const desasignar = async (usuarioId, rolId) => {
    try {
      await rolUsuariosService.desasignar(usuarioId, rolId);
      setMensaje({ tipo: 'success', texto: 'Rol desasignado correctamente' });
      recargar();
    } catch (err) {
      setMensaje({ tipo: 'error', texto: 'No se pudo desasignar el rol' });
    } finally {
      setConfirmarEliminar(null);
    }
  };

  const asignarRol = async () => {
    try {
      await rolUsuariosService.asignar(formAsignar.usuarioId, formAsignar.rolId);
      setMensaje({ tipo: 'success', texto: 'Rol asignado correctamente' });
      setModalAsignarAbierto(false);
      setFormAsignar({ usuarioId: '', rolId: '' });
      recargar();
    } catch (err) {
      setMensaje({ tipo: 'error', texto: 'No se pudo asignar el rol' });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Asignación de Roles a Usuarios</h2>
          <p className="text-gray-600">
            Gestiona qué roles tiene cada usuario en el sistema
          </p>
        </div>
        <div className="flex gap-2">
          <Boton onClick={recargar} variant="outline" size="sm">
            Refrescar
          </Boton>
          <Boton
            onClick={() => setModalAsignarAbierto(true)}
            variant="primary"
            size="sm"
            icono={Plus}
          >
            Asignar Rol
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
              <th className="px-6 py-3 text-sm font-semibold text-gray-700">Rol</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-700 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {cargando || cargandoUsuarios || cargandoRoles ? (
              <tr>
                <td colSpan="3" className="px-6 py-10 text-center text-gray-500">
                  Cargando asignaciones...
                </td>
              </tr>
            ) : asignaciones.length === 0 ? (
              <tr>
                <td colSpan="3" className="px-6 py-10 text-center text-gray-500">
                  No hay asignaciones de roles registradas.
                </td>
              </tr>
            ) : (
              asignaciones.map((a) => {
                const usuario = usuarios.find((u) => u.id === a.usuarioId);
                const rol = roles.find((r) => r.id === a.rolId);
                return (
                  <tr key={`${a.usuarioId}-${a.rolId}`} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {usuario?.username || `ID ${a.usuarioId}`}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                      {rol?.nombre || `ID ${a.rolId}`}
                    </td>
                    <td className="px-6 py-4 text-right text-sm">
                      <Boton
                        onClick={() => setConfirmarEliminar({ usuarioId: a.usuarioId, rolId: a.rolId })}
                        variant="danger"
                        size="sm"
                        icono={Trash}
                      />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      {/* Modal de asignación de rol */}
      <Modal
        abierto={modalAsignarAbierto}
        onCerrar={() => setModalAsignarAbierto(false)}
        titulo="Asignar Rol a Usuario"
        tamaño="md"
      >
        <form onSubmit={(e) => { e.preventDefault(); asignarRol(); }} className="space-y-4">
          {error && (
            <Alerta tipo="error" onCerrar={() => setError(null)}>
              {error}
            </Alerta>
          )}
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Usuario <span className="text-red-500 ml-1">*</span>
          </label>
          <select
            name="usuarioId"
            value={formAsignar.usuarioId}
            onChange={(e) => setFormAsignar({ ...formAsignar, usuarioId: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:border-usb-500 focus:ring-usb-200"
          >
            <option value="">Selecciona un usuario...</option>
            {usuarios.map((u) => (
              <option key={u.id} value={u.id}>
                {u.username} ({u.email})
              </option>
            ))}
          </select>
          <label className="block text-sm font-medium text-gray-700 mt-4 mb-1.5">
            Rol <span className="text-red-500 ml-1">*</span>
          </label>
          <select
            name="rolId"
            value={formAsignar.rolId}
            onChange={(e) => setFormAsignar({ ...formAsignar, rolId: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:border-usb-500 focus:ring-usb-200"
          >
            <option value="">Selecciona un rol...</option>
            {roles.map((r) => (
              <option key={r.id} value={r.id}>
                {r.nombre}
              </option>
            ))}
          </select>
          <div className="flex justify-end gap-2 pt-2">
            <Boton
              type="button"
              onClick={() => setModalAsignarAbierto(false)}
              variant="ghost"
              size="sm"
            >
              Cancelar
            </Boton>
            <Boton type="submit" variant="primary" size="sm">
              Asignar
            </Boton>
          </div>
        </form>
      </Modal>

      {/* Modal de confirmación desasignación */}
      {confirmarEliminar && (
        <Modal
          abierto
          onCerrar={() => setConfirmarEliminar(null)}
          titulo="Confirmar desasignación"
          tamaño="sm"
        >
          <p className="mb-6">
            ¿Estás seguro de que deseas quitar este rol al usuario?
          </p>
          <div className="flex justify-end gap-2">
            <Boton
              onClick={() => setConfirmarEliminar(null)}
              variant="ghost"
              size="sm"
            >
              Cancelar
            </Boton>
            <Boton
              onClick={() => desasignar(confirmarEliminar.usuarioId, confirmarEliminar.rolId)}
              variant="danger"
              size="sm"
            >
              Quitar
            </Boton>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default ListaRolUsuarios;