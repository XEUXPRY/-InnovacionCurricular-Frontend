import { useState } from 'react';
import { Plus, Edit, Trash2, RefreshCw } from 'lucide-react';
import { useAspectosNormativos } from '../../../hooks/useAspectosNormativos';
import { aspectosNormativosService } from '../../../services/aspectosNormativos';
import Boton from '../../../components/ui/Boton';
import Modal from '../../../components/ui/Modal';
import Alerta from '../../../components/ui/Alerta';
import FormAspecto from './FormAspecto';

const ListaAspectos = () => {
  const { aspectos, cargando, error, recargar } = useAspectosNormativos();
  const [modalFormulario, setModalFormulario] = useState(false);
  const [aspectoEditar, setAspectoEditar] = useState(null);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [aspectoEliminar, setAspectoEliminar] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  const abrirCrear = () => {
    setAspectoEditar(null);
    setModalFormulario(true);
  };

  const abrirEditar = (aspecto) => {
    setAspectoEditar(aspecto);
    setModalFormulario(true);
  };

  const abrirEliminar = (aspecto) => {
    setAspectoEliminar(aspecto);
    setModalEliminar(true);
  };

  const confirmarEliminar = async () => {
    try {
      await aspectosNormativosService.eliminar(aspectoEliminar.id);
      setMensaje({ tipo: 'success', texto: 'Aspecto normativo eliminado correctamente' });
      setModalEliminar(false);
      setAspectoEliminar(null);
      recargar();
    } catch {
      setMensaje({ tipo: 'error', texto: 'No se pudo eliminar el aspecto normativo' });
    }
  };

  const alGuardar = () => {
    setModalFormulario(false);
    setAspectoEditar(null);
    setMensaje({
      tipo: 'success',
      texto: aspectoEditar ? 'Aspecto actualizado' : 'Aspecto creado',
    });
    recargar();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Aspectos normativos</h1>
          <p className="text-sm text-gray-500 mt-1">
            Leyes, decretos y resoluciones aplicables a los programas académicos
          </p>
        </div>
        <div className="flex gap-2">
          <Boton variant="outline" icono={RefreshCw} onClick={recargar}>
            Refrescar
          </Boton>
          <Boton variant="primary" icono={Plus} onClick={abrirCrear}>
            Nuevo aspecto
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
          Cargando aspectos normativos...
        </div>
      )}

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
                    Tipo
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">
                    Descripción
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">
                    Fuente
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-700 w-32">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {aspectos.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-12 text-gray-500">
                      No hay aspectos normativos registrados aún.
                      <br />
                      <span className="text-xs">
                        Haz clic en "Nuevo aspecto" para crear el primero.
                      </span>
                    </td>
                  </tr>
                ) : (
                  aspectos.map((aspecto) => (
                    <tr
                      key={aspecto.id}
                      className="border-b border-gray-100 hover:bg-usb-50/40 transition-colors"
                    >
                      <td className="px-4 py-3 text-gray-500 font-mono text-xs">
                        {aspecto.id}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-block bg-usb-100 text-usb-700 text-xs font-medium px-2 py-1 rounded">
                          {aspecto.tipo}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-900">
                        {aspecto.descripcion}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {aspecto.fuente}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => abrirEditar(aspecto)}
                            className="p-2 rounded-lg text-usb-600 hover:bg-usb-100 transition-colors"
                            title="Editar"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => abrirEliminar(aspecto)}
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
          setAspectoEditar(null);
        }}
        titulo={aspectoEditar ? 'Editar aspecto normativo' : 'Nuevo aspecto normativo'}
      >
        <FormAspecto
          aspecto={aspectoEditar}
          onGuardar={alGuardar}
          onCancelar={() => {
            setModalFormulario(false);
            setAspectoEditar(null);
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
          ¿Estás seguro que deseas eliminar el aspecto normativo{' '}
          <strong>{aspectoEliminar?.tipo}</strong>?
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

export default ListaAspectos;