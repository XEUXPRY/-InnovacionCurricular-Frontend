import { useState } from 'react';
import { Plus, Edit, Trash2, RefreshCw } from 'lucide-react';
import { useAcreditaciones } from '../../../hooks/useAcreditaciones';
import { useProgramas } from '../../../hooks/useProgramas';
import { acreditacionesService } from '../../../services/acreditaciones';
import Boton from '../../../components/ui/Boton';
import Modal from '../../../components/ui/Modal';
import Alerta from '../../../components/ui/Alerta';
import FormAcreditacion from './FormAcreditacion';

const formatoFecha = (fecha) => (fecha ? String(fecha).slice(0, 10) : '—');

const ListaAcreditaciones = () => {
  const { acreditaciones, cargando, error, recargar } = useAcreditaciones();
  const { programas } = useProgramas();
  const [modalFormulario, setModalFormulario] = useState(false);
  const [acreditacionEditar, setAcreditacionEditar] = useState(null);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [acreditacionEliminar, setAcreditacionEliminar] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  const nombrePrograma = (id) =>
    programas.find((p) => p.id === id)?.nombre || `Programa #${id}`;

  const abrirCrear = () => {
    setAcreditacionEditar(null);
    setModalFormulario(true);
  };

  const abrirEditar = (acreditacion) => {
    setAcreditacionEditar(acreditacion);
    setModalFormulario(true);
  };

  const abrirEliminar = (acreditacion) => {
    setAcreditacionEliminar(acreditacion);
    setModalEliminar(true);
  };

  const confirmarEliminar = async () => {
    try {
      await acreditacionesService.eliminar(acreditacionEliminar.resolucion);
      setMensaje({
        tipo: 'success',
        texto: 'Acreditación eliminada correctamente',
      });
      setModalEliminar(false);
      setAcreditacionEliminar(null);
      recargar();
    } catch {
      setMensaje({ tipo: 'error', texto: 'No se pudo eliminar la acreditación' });
    }
  };

  const alGuardar = () => {
    setModalFormulario(false);
    setAcreditacionEditar(null);
    setMensaje({
      tipo: 'success',
      texto: acreditacionEditar ? 'Acreditación actualizada' : 'Acreditación creada',
    });
    recargar();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Acreditaciones</h1>
          <p className="text-sm text-gray-500 mt-1">
            Registros de acreditación por programa académico
          </p>
        </div>
        <div className="flex gap-2">
          <Boton variant="outline" icono={RefreshCw} onClick={recargar}>
            Refrescar
          </Boton>
          <Boton variant="primary" icono={Plus} onClick={abrirCrear}>
            Nueva acreditación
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
          Cargando acreditaciones...
        </div>
      )}
      {!cargando && !error && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-24">
                    Resolución
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">
                    Tipo
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-40">
                    Calificación
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-32">
                    Fecha inicio
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-32">
                    Fecha fin
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">
                    Programa
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-700 w-24">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {acreditaciones.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-10 text-center text-gray-400">
                      No hay acreditaciones registradas aún.
                      <br />
                      <span className="text-xs">
                        Haz clic en "Nueva acreditación" para crear la primera.
                      </span>
                    </td>
                  </tr>
                ) : (
                  acreditaciones.map((acreditacion) => (
                    <tr
                      key={acreditacion.resolucion}
                      className="border-b border-gray-100 hover:bg-usb-50/40 transition-colors"
                    >
                      <td className="px-4 py-3 text-gray-500 font-mono text-xs">
                        {acreditacion.resolucion}
                      </td>
                      <td className="px-4 py-3 text-gray-900 font-medium">
                        {acreditacion.tipo}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-usb-50 text-usb-700 border border-usb-100">
                          {acreditacion.calificacion}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {formatoFecha(acreditacion.fechaInicio)}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {formatoFecha(acreditacion.fechaFin)}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {nombrePrograma(acreditacion.programa)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => abrirEditar(acreditacion)}
                            className="p-2 rounded-lg text-usb-600 hover:bg-usb-100 transition-colors"
                            title="Editar"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => abrirEliminar(acreditacion)}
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
          setAcreditacionEditar(null);
        }}
        titulo={acreditacionEditar ? 'Editar acreditación' : 'Nueva acreditación'}
        tamaño="md"
      >
        <FormAcreditacion
          acreditacion={acreditacionEditar}
          onGuardar={alGuardar}
          onCancelar={() => {
            setModalFormulario(false);
            setAcreditacionEditar(null);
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
          ¿Estás seguro que deseas eliminar la acreditación con resolución{' '}
          <strong>{acreditacionEliminar?.resolucion}</strong>?
          <br />
          <span className="text-sm text-gray-500">
            Esta acción elimina el registro físicamente y no se puede deshacer.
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

export default ListaAcreditaciones;


