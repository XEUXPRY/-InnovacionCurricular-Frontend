import { useState } from 'react';
import { Plus, Edit, Trash2, RefreshCw, Mail, Phone, MapPin } from 'lucide-react';
import { useAliados } from '../../../hooks/useAliados';
import { aliadosService } from '../../../services/aliados';
import Boton from '../../../components/ui/Boton';
import Modal from '../../../components/ui/Modal';
import Alerta from '../../../components/ui/Alerta';
import FormAliado from './FormAliado';

const ListaAliados = () => {
  const { aliados, cargando, error, recargar } = useAliados();
  const [modalFormulario, setModalFormulario] = useState(false);
  const [aliadoEditar, setAliadoEditar] = useState(null);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [aliadoEliminar, setAliadoEliminar] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  const abrirCrear = () => {
    setAliadoEditar(null);
    setModalFormulario(true);
  };

  const abrirEditar = (aliado) => {
    setAliadoEditar(aliado);
    setModalFormulario(true);
  };

  const abrirEliminar = (aliado) => {
    setAliadoEliminar(aliado);
    setModalEliminar(true);
  };

  const confirmarEliminar = async () => {
    try {
      await aliadosService.eliminar(aliadoEliminar.nit);
      setMensaje({ tipo: 'success', texto: 'Aliado eliminado correctamente' });
      setModalEliminar(false);
      setAliadoEliminar(null);
      recargar();
    } catch {
      setMensaje({ tipo: 'error', texto: 'No se pudo eliminar el aliado' });
    }
  };

  const alGuardar = () => {
    setModalFormulario(false);
    setAliadoEditar(null);
    setMensaje({
      tipo: 'success',
      texto: aliadoEditar ? 'Aliado actualizado' : 'Aliado creado',
    });
    recargar();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Aliados institucionales</h1>
          <p className="text-sm text-gray-500 mt-1">
            Empresas, instituciones y organizaciones aliadas de la universidad
          </p>
        </div>
        <div className="flex gap-2">
          <Boton variant="outline" icono={RefreshCw} onClick={recargar}>
            Refrescar
          </Boton>
          <Boton variant="primary" icono={Plus} onClick={abrirCrear}>
            Nuevo aliado
          </Boton>
        </div>
      </div>

      {mensaje && (
        <div className="mb-4">
          <Alerta tipo={mensaje.tipo} onCerrar={() => setMensaje(null)}>
            {mensaje.texto}
          </Alerta>
        </div>
      )}

      {error && (
        <div className="mb-4">
          <Alerta tipo="error">Error al cargar los datos: {error}</Alerta>
        </div>
      )}

      {cargando && (
        <div className="text-center py-16 text-gray-500">
          Cargando aliados...
        </div>
      )}

      {!cargando && !error && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-32">
                    NIT
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">
                    Razón social
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">
                    Contacto
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">
                    Ciudad
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-700 w-32">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {aliados.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-12 text-gray-500">
                      No hay aliados registrados aún.
                      <br />
                      <span className="text-xs">
                        Haz clic en "Nuevo aliado" para crear el primero.
                      </span>
                    </td>
                  </tr>
                ) : (
                  aliados.map((aliado) => (
                    <tr
                      key={aliado.nit}
                      className="border-b border-gray-100 hover:bg-usb-50/40 transition-colors"
                    >
                      <td className="px-4 py-3 text-gray-500 font-mono text-xs">
                        {aliado.nit}
                      </td>
                      <td className="px-4 py-3 text-gray-900 font-medium">
                        {aliado.razonSocial}
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-gray-700">{aliado.nombreContacto}</div>
                        <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-0.5">
                          <Mail size={12} />
                          {aliado.correo}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-0.5">
                          <Phone size={12} />
                          {aliado.telefono}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5 text-gray-600">
                          <MapPin size={14} />
                          {aliado.ciudad}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => abrirEditar(aliado)}
                            className="p-2 rounded-lg text-usb-600 hover:bg-usb-100 transition-colors"
                            title="Editar"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => abrirEliminar(aliado)}
                            className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                            title="Eliminar"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal
        abierto={modalFormulario}
        onCerrar={() => {
          setModalFormulario(false);
          setAliadoEditar(null);
        }}
        titulo={aliadoEditar ? 'Editar aliado' : 'Nuevo aliado'}
        tamaño="lg"
      >
        <FormAliado
          aliado={aliadoEditar}
          onGuardar={alGuardar}
          onCancelar={() => {
            setModalFormulario(false);
            setAliadoEditar(null);
          }}
        />
      </Modal>

      <Modal
        abierto={modalEliminar}
        onCerrar={() => setModalEliminar(false)}
        titulo="Confirmar eliminación"
        tamaño="sm"
      >
        <p className="text-gray-700 mb-6">
          ¿Estás seguro que deseas eliminar el aliado{' '}
          <strong>{aliadoEliminar?.razonSocial}</strong>?
          <br />
          <span className="text-sm text-gray-500">
            Esta acción es un borrado lógico. El registro quedará inactivo.
          </span>
        </p>
        <div className="flex justify-end gap-3">
          <Boton variant="secondary" onClick={() => setModalEliminar(false)}>
            Cancelar
          </Boton>
          <Boton variant="danger" icono={Trash2} onClick={confirmarEliminar}>
            Eliminar
          </Boton>
        </div>
      </Modal>
    </div>
  );
};

export default ListaAliados;