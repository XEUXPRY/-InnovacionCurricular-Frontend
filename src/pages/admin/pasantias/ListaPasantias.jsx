import { useState } from 'react';
import { Plus, Edit, Trash2, RefreshCw } from 'lucide-react';
import { usePasantias } from '../../../hooks/usePasantias';
import { useProgramas } from '../../../hooks/useProgramas';
import { pasantiasService } from '../../../services/pasantias';
import Boton from '../../../components/ui/Boton';
import Modal from '../../../components/ui/Modal';
import Alerta from '../../../components/ui/Alerta';
import FormPasantia from './FormPasantia';

const ListaPasantias = () => {
  const { pasantias, cargando, error, recargar } = usePasantias();
  const { programas } = useProgramas();
  const [modalFormulario, setModalFormulario] = useState(false);
  const [pasantiaEditar, setPasantiaEditar] = useState(null);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [pasantiaEliminar, setPasantiaEliminar] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  const nombrePrograma = (id) =>
    programas.find((p) => p.id === id)?.nombre || `Programa #${id}`;

  const abrirCrear = () => {
    setPasantiaEditar(null);
    setModalFormulario(true);
  };

  const abrirEditar = (pasantia) => {
    setPasantiaEditar(pasantia);
    setModalFormulario(true);
  };

  const abrirEliminar = (pasantia) => {
    setPasantiaEliminar(pasantia);
    setModalEliminar(true);
  };

  const confirmarEliminar = async () => {
    try {
      await pasantiasService.eliminar(pasantiaEliminar.id);
      setMensaje({
        tipo: 'success',
        texto: 'Pasantía eliminada correctamente',
      });
      setModalEliminar(false);
      setPasantiaEliminar(null);
      recargar();
    } catch {
      setMensaje({ tipo: 'error', texto: 'No se pudo eliminar la pasantía' });
    }
  };

  const alGuardar = () => {
    setModalFormulario(false);
    setPasantiaEditar(null);
    setMensaje({
      tipo: 'success',
      texto: pasantiaEditar ? 'Pasantía actualizada' : 'Pasantía creada',
    });
    recargar();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pasantías</h1>
          <p className="text-sm text-gray-500 mt-1">
            Pasantías académicas por programa
          </p>
        </div>
        <div className="flex gap-2">
          <Boton variant="outline" icono={RefreshCw} onClick={recargar}>
            Refrescar
          </Boton>
          <Boton variant="primary" icono={Plus} onClick={abrirCrear}>
            Nueva pasantía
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
          Cargando pasantías...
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
                    País
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-32">
                    Empresa
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">
                    Descripción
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
                {pasantias.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-10 text-center text-gray-400">
                      No hay pasantías registradas aún.
                      <br />
                      <span className="text-xs">
                        Haz clic en "Nueva pasantía" para crear la primera.
                      </span>
                    </td>
                  </tr>
                ) : (
                  pasantias.map((pasantia) => (
                    <tr
                      key={pasantia.id}
                      className="border-b border-gray-100 hover:bg-usb-50/40 transition-colors"
                    >
                      <td className="px-4 py-3 text-gray-500 font-mono text-xs">
                        {pasantia.id}
                      </td>
                      <td className="px-4 py-3 text-gray-900 font-medium">
                        {pasantia.nombre}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {pasantia.pais}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {pasantia.empresa}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {pasantia.descripcion}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {nombrePrograma(pasantia.programa)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => abrirEditar(pasantia)}
                            className="p-2 rounded-lg text-usb-600 hover:bg-usb-100 transition-colors"
                            title="Editar"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => abrirEliminar(pasantia)}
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
          setPasantiaEditar(null);
        }}
        titulo={pasantiaEditar ? 'Editar pasantía' : 'Nueva pasantía'}
        tamaño="md"
      >
        <FormPasantia
          pasantia={pasantiaEditar}
          onGuardar={alGuardar}
          onCancelar={() => {
            setModalFormulario(false);
            setPasantiaEditar(null);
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
          ¿Estás seguro que deseas eliminar la pasantía{' '}
          <strong>{pasantiaEliminar?.nombre}</strong>?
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

export default ListaPasantias;
