import { useState } from 'react';
import { Plus, Edit, Trash2, RefreshCw } from 'lucide-react';
import { usePracticasEstrategias } from '../../../hooks/usePracticasEstrategias';
import { practicasEstrategiasService } from '../../../services/practicasEstrategias';
import Boton from '../../../components/ui/Boton';
import Modal from '../../../components/ui/Modal';
import Alerta from '../../../components/ui/Alerta';
import FormPractica from './FormPractica';

const ListaPracticas = () => {
  const { practicas, cargando, error, recargar } = usePracticasEstrategias();
  const [modalFormulario, setModalFormulario] = useState(false);
  const [practicaEditar, setPracticaEditar] = useState(null);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [practicaEliminar, setPracticaEliminar] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  const abrirCrear = () => {
    setPracticaEditar(null);
    setModalFormulario(true);
  };

  const abrirEditar = (practica) => {
    setPracticaEditar(practica);
    setModalFormulario(true);
  };

  const abrirEliminar = (practica) => {
    setPracticaEliminar(practica);
    setModalEliminar(true);
  };

  const confirmarEliminar = async () => {
    try {
      await practicasEstrategiasService.eliminar(practicaEliminar.id);
      setMensaje({ tipo: 'success', texto: 'Práctica eliminada correctamente' });
      setModalEliminar(false);
      setPracticaEliminar(null);
      recargar();
    } catch {
      setMensaje({ tipo: 'error', texto: 'No se pudo eliminar la práctica' });
    }
  };

  const alGuardar = () => {
    setModalFormulario(false);
    setPracticaEditar(null);
    setMensaje({
      tipo: 'success',
      texto: practicaEditar ? 'Práctica actualizada' : 'Práctica creada',
    });
    recargar();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Prácticas y estrategias pedagógicas
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Catálogo de prácticas y estrategias aplicadas en la institución
          </p>
        </div>
        <div className="flex gap-2">
          <Boton variant="outline" icono={RefreshCw} onClick={recargar}>
            Refrescar
          </Boton>
          <Boton variant="primary" icono={Plus} onClick={abrirCrear}>
            Nueva práctica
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
          Cargando prácticas...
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
                {practicas.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-12 text-gray-500">
                      No hay prácticas registradas aún.
                      <br />
                      <span className="text-xs">
                        Haz clic en "Nueva práctica" para crear la primera.
                      </span>
                    </td>
                  </tr>
                ) : (
                  practicas.map((practica) => (
                    <tr
                      key={practica.id}
                      className="border-b border-gray-100 hover:bg-usb-50/40 transition-colors"
                    >
                      <td className="px-4 py-3 text-gray-500 font-mono text-xs">
                        {practica.id}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-block bg-usb-100 text-usb-700 text-xs font-medium px-2 py-1 rounded">
                          {practica.tipo}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-900 font-medium">
                        {practica.nombre}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {practica.descripcion}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => abrirEditar(practica)}
                            className="p-2 rounded-lg text-usb-600 hover:bg-usb-100 transition-colors"
                            title="Editar"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => abrirEliminar(practica)}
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
          setPracticaEditar(null);
        }}
        titulo={practicaEditar ? 'Editar práctica' : 'Nueva práctica'}
      >
        <FormPractica
          practica={practicaEditar}
          onGuardar={alGuardar}
          onCancelar={() => {
            setModalFormulario(false);
            setPracticaEditar(null);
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
          ¿Estás seguro que deseas eliminar la práctica{' '}
          <strong>{practicaEliminar?.nombre}</strong>?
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

export default ListaPracticas;