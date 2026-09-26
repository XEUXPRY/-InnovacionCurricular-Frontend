import { useState } from 'react';
import { Plus, Edit, Trash2, RefreshCw } from 'lucide-react';
import { useEnfoques } from '../../../hooks/useEnfoques';
import { enfoquesService } from '../../../services/enfoques';
import Boton from '../../../components/ui/Boton';
import Modal from '../../../components/ui/Modal';
import Alerta from '../../../components/ui/Alerta';
import FormEnfoque from './FormEnfoque';

const ListaEnfoques = () => {
  const { enfoques, cargando, error, recargar } = useEnfoques();
  const [modalFormulario, setModalFormulario] = useState(false);
  const [enfoqueEditar, setEnfoqueEditar] = useState(null);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [enfoqueEliminar, setEnfoqueEliminar] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  const abrirCrear = () => {
    setEnfoqueEditar(null);
    setModalFormulario(true);
  };

  const abrirEditar = (enfoque) => {
    setEnfoqueEditar(enfoque);
    setModalFormulario(true);
  };

  const abrirEliminar = (enfoque) => {
    setEnfoqueEliminar(enfoque);
    setModalEliminar(true);
  };

  const confirmarEliminar = async () => {
    try {
      await enfoquesService.eliminar(enfoqueEliminar.id);
      setMensaje({ tipo: 'success', texto: 'Enfoque eliminado correctamente' });
      setModalEliminar(false);
      setEnfoqueEliminar(null);
      recargar();
    } catch (err) {
      setMensaje({ tipo: 'error', texto: 'No se pudo eliminar el enfoque' });
    }
  };

  const alGuardar = () => {
    setModalFormulario(false);
    setEnfoqueEditar(null);
    setMensaje({
      tipo: 'success',
      texto: enfoqueEditar ? 'Enfoque actualizado' : 'Enfoque creado',
    });
    recargar();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Enfoques pedagógicos</h1>
          <p className="text-sm text-gray-500 mt-1">
            Catálogo de enfoques aplicados en los programas académicos
          </p>
        </div>
        <div className="flex gap-2">
          <Boton variant="outline" icono={RefreshCw} onClick={recargar}>
            Refrescar
          </Boton>
          <Boton variant="primary" icono={Plus} onClick={abrirCrear}>
            Nuevo enfoque
          </Boton>
        </div>
      </div>

      {/* Mensaje de éxito/error */}
      {mensaje && (
        <div className="mb-4">
          <Alerta tipo={mensaje.tipo} onCerrar={() => setMensaje(null)}>
            {mensaje.texto}
          </Alerta>
        </div>
      )}

      {/* Error de carga */}
      {error && (
        <div className="mb-4">
          <Alerta tipo="error">Error al cargar los datos: {error}</Alerta>
        </div>
      )}

      {/* Estado de carga */}
      {cargando && (
        <div className="text-center py-16 text-gray-500">
          Cargando enfoques...
        </div>
      )}

      {/* Tabla */}
      {!cargando && !error && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-16">
                    ID
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">
                    Nombre
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">
                    Descripción
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-700 w-32">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {enfoques.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center py-12 text-gray-500">
                      No hay enfoques registrados aún.
                      <br />
                      <span className="text-xs">
                        Haz clic en "Nuevo enfoque" para crear el primero.
                      </span>
                    </td>
                  </tr>
                ) : (
                  enfoques.map((enfoque) => (
                    <tr
                      key={enfoque.id}
                      className="border-b border-gray-100 hover:bg-usb-50/40 transition-colors"
                    >
                      <td className="px-4 py-3 text-gray-500 font-mono text-xs">
                        {enfoque.id}
                      </td>
                      <td className="px-4 py-3 text-gray-900 font-medium">
                        {enfoque.nombre}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {enfoque.descripcion}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => abrirEditar(enfoque)}
                            className="p-2 rounded-lg text-usb-600 hover:bg-usb-100 transition-colors"
                            title="Editar"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => abrirEliminar(enfoque)}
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

      {/* Modal formulario crear/editar */}
      <Modal
        abierto={modalFormulario}
        onCerrar={() => {
          setModalFormulario(false);
          setEnfoqueEditar(null);
        }}
        titulo={enfoqueEditar ? 'Editar enfoque' : 'Nuevo enfoque'}
      >
        <FormEnfoque
          enfoque={enfoqueEditar}
          onGuardar={alGuardar}
          onCancelar={() => {
            setModalFormulario(false);
            setEnfoqueEditar(null);
          }}
        />
      </Modal>

      {/* Modal confirmación eliminar */}
      <Modal
        abierto={modalEliminar}
        onCerrar={() => setModalEliminar(false)}
        titulo="Confirmar eliminación"
        tamaño="sm"
      >
        <p className="text-gray-700 mb-6">
          ¿Estás seguro que deseas eliminar el enfoque{' '}
          <strong>{enfoqueEliminar?.nombre}</strong>?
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

export default ListaEnfoques;