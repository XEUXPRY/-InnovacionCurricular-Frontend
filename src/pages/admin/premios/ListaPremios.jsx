import { useState } from 'react';
import { Plus, Edit, Trash2, RefreshCw } from 'lucide-react';
import { usePremios } from '../../../hooks/usePremios';
import { useProgramas } from '../../../hooks/useProgramas';
import { premiosService } from '../../../services/premios';
import Boton from '../../../components/ui/Boton';
import Modal from '../../../components/ui/Modal';
import Alerta from '../../../components/ui/Alerta';
import FormPremio from './FormPremio';

const formatoFecha = (fecha) => (fecha ? String(fecha).slice(0, 10) : '—');

const ListaPremios = () => {
  const { premios, cargando, error, recargar } = usePremios();
  const { programas } = useProgramas();
  const [modalFormulario, setModalFormulario] = useState(false);
  const [premioEditar, setPremioEditar] = useState(null);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [premioEliminar, setPremioEliminar] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  const nombrePrograma = (id) =>
    programas.find((p) => p.id === id)?.nombre || `Programa #${id}`;

  const abrirCrear = () => {
    setPremioEditar(null);
    setModalFormulario(true);
  };

  const abrirEditar = (premio) => {
    setPremioEditar(premio);
    setModalFormulario(true);
  };

  const abrirEliminar = (premio) => {
    setPremioEliminar(premio);
    setModalEliminar(true);
  };

  const confirmarEliminar = async () => {
    try {
      await premiosService.eliminar(premioEliminar.id);
      setMensaje({
        tipo: 'success',
        texto: 'Premio eliminado correctamente',
      });
      setModalEliminar(false);
      setPremioEliminar(null);
      recargar();
    } catch {
      setMensaje({ tipo: 'error', texto: 'No se pudo eliminar el premio' });
    }
  };

  const alGuardar = () => {
    setModalFormulario(false);
    setPremioEditar(null);
    setMensaje({
      tipo: 'success',
      texto: premioEditar ? 'Premio actualizado' : 'Premio creado',
    });
    recargar();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Premios</h1>
          <p className="text-sm text-gray-500 mt-1">
            Premios y reconocimientos académicos por programa
          </p>
        </div>
        <div className="flex gap-2">
          <Boton variant="outline" icono={RefreshCw} onClick={recargar}>
            Refrescar
          </Boton>
          <Boton variant="primary" icono={Plus} onClick={abrirCrear}>
            Nuevo premio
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
          Cargando premios...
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
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-32">
                    Fecha
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-40">
                    Entidad otorgante
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-24">
                    País
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-32">
                    Programa
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-700 w-24">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {premios.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-10 text-center text-gray-400">
                      No hay premios registrados aún.
                      <br />
                      <span className="text-xs">
                        Haz clic en "Nuevo premio" para crear el primero.
                      </span>
                    </td>
                  </tr>
                ) : (
                  premios.map((premio) => (
                    <tr
                      key={premio.id}
                      className="border-b border-gray-100 hover:bg-usb-50/40 transition-colors"
                    >
                      <td className="px-4 py-3 text-gray-500 font-mono text-xs">
                        {premio.id}
                      </td>
                      <td className="px-4 py-3 text-gray-900 font-medium">
                        {premio.nombre}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {formatoFecha(premio.fecha)}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {premio.entidadOtorgante}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {premio.pais}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {nombrePrograma(premio.programa)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => abrirEditar(premio)}
                            className="p-2 rounded-lg text-usb-600 hover:bg-usb-100 transition-colors"
                            title="Editar"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => abrirEliminar(premio)}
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
          setPremioEditar(null);
        }}
        titulo={premioEditar ? 'Editar premio' : 'Nuevo premio'}
        tamaño="md"
      >
        <FormPremio
          premio={premioEditar}
          onGuardar={alGuardar}
          onCancelar={() => {
            setModalFormulario(false);
            setPremioEditar(null);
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
          ¿Estás seguro que deseas eliminar el premio{' '}
          <strong>{premioEliminar?.nombre}</strong>?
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

export default ListaPremios;
