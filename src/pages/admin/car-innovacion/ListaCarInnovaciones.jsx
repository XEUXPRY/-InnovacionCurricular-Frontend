import { useState } from 'react';
import { Plus, Edit, Trash2, RefreshCw } from 'lucide-react';
import { useCarInnovaciones } from '../../../hooks/useCarInnovaciones';
import { carInnovacionesService } from '../../../services/carInnovaciones';
import Boton from '../../../components/ui/Boton';
import Modal from '../../../components/ui/Modal';
import Alerta from '../../../components/ui/Alerta';
import FormCarInnovacion from './FormCarInnovacion';

const ListaCarInnovaciones = () => {
  const { carInnovaciones, cargando, error, recargar } = useCarInnovaciones();
  const [modalFormulario, setModalFormulario] = useState(false);
  const [carInnovacionEditar, setCarInnovacionEditar] = useState(null);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [carInnovacionEliminar, setCarInnovacionEliminar] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  const abrirCrear = () => {
    setCarInnovacionEditar(null);
    setModalFormulario(true);
  };

  const abrirEditar = (carInnovacion) => {
    setCarInnovacionEditar(carInnovacion);
    setModalFormulario(true);
  };

  const abrirEliminar = (carInnovacion) => {
    setCarInnovacionEliminar(carInnovacion);
    setModalEliminar(true);
  };

  const confirmarEliminar = async () => {
    try {
      await carInnovacionesService.eliminar(carInnovacionEliminar.id);
      setMensaje({ tipo: 'success', texto: 'Característica eliminada correctamente' });
      setModalEliminar(false);
      setCarInnovacionEliminar(null);
      recargar();
    } catch {
      setMensaje({ tipo: 'error', texto: 'No se pudo eliminar la característica' });
    }
  };

  const alGuardar = () => {
    setModalFormulario(false);
    setCarInnovacionEditar(null);
    setMensaje({
      tipo: 'success',
      texto: carInnovacionEditar ? 'Característica actualizada' : 'Característica creada',
    });
    recargar();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Características de innovación curricular
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Características innovadoras implementadas en los programas académicos
          </p>
        </div>
        <div className="flex gap-2">
          <Boton variant="outline" icono={RefreshCw} onClick={recargar}>
            Refrescar
          </Boton>
          <Boton variant="primary" icono={Plus} onClick={abrirCrear}>
            Nueva característica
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
          Cargando características...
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
                    Nombre
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">
                    Tipo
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
                {carInnovaciones.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-12 text-gray-500">
                      No hay características registradas aún.
                      <br />
                      <span className="text-xs">
                        Haz clic en "Nueva característica" para crear la primera.
                      </span>
                    </td>
                  </tr>
                ) : (
                  carInnovaciones.map((carInnovacion) => (
                    <tr
                      key={carInnovacion.id}
                      className="border-b border-gray-100 hover:bg-usb-50/40 transition-colors"
                    >
                      <td className="px-4 py-3 text-gray-500 font-mono text-xs">
                        {carInnovacion.id}
                      </td>
                      <td className="px-4 py-3 text-gray-900 font-medium">
                        {carInnovacion.nombre}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-block bg-usb-100 text-usb-700 text-xs font-medium px-2 py-1 rounded">
                          {carInnovacion.tipo}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-600 max-w-md truncate">
                        {carInnovacion.descripcion}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => abrirEditar(carInnovacion)}
                            className="p-2 rounded-lg text-usb-600 hover:bg-usb-100 transition-colors"
                            title="Editar"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => abrirEliminar(carInnovacion)}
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
          setCarInnovacionEditar(null);
        }}
        titulo={
          carInnovacionEditar
            ? 'Editar característica'
            : 'Nueva característica de innovación'
        }
        tamaño="lg"
      >
        <FormCarInnovacion
          carInnovacion={carInnovacionEditar}
          onGuardar={alGuardar}
          onCancelar={() => {
            setModalFormulario(false);
            setCarInnovacionEditar(null);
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
          ¿Estás seguro que deseas eliminar la característica{' '}
          <strong>{carInnovacionEliminar?.nombre}</strong>?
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

export default ListaCarInnovaciones;