import { useState } from 'react';
import { Plus, Edit, Trash2, RefreshCw } from 'lucide-react';
import { useAreasConocimiento } from '../../../hooks/useAreasConocimiento';
import { areasConocimientoService } from '../../../services/areasConocimiento';
import Boton from '../../../components/ui/Boton';
import Modal from '../../../components/ui/Modal';
import Alerta from '../../../components/ui/Alerta';
import FormArea from './FormArea';

const ListaAreas = () => {
  const { areas, cargando, error, recargar } = useAreasConocimiento();
  const [modalFormulario, setModalFormulario] = useState(false);
  const [areaEditar, setAreaEditar] = useState(null);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [areaEliminar, setAreaEliminar] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  const abrirCrear = () => {
    setAreaEditar(null);
    setModalFormulario(true);
  };

  const abrirEditar = (area) => {
    setAreaEditar(area);
    setModalFormulario(true);
  };

  const abrirEliminar = (area) => {
    setAreaEliminar(area);
    setModalEliminar(true);
  };

  const confirmarEliminar = async () => {
    try {
      await areasConocimientoService.eliminar(areaEliminar.id);
      setMensaje({ tipo: 'success', texto: 'Área eliminada correctamente' });
      setModalEliminar(false);
      setAreaEliminar(null);
      recargar();
    } catch {
      setMensaje({ tipo: 'error', texto: 'No se pudo eliminar el área' });
    }
  };

  const alGuardar = () => {
    setModalFormulario(false);
    setAreaEditar(null);
    setMensaje({
      tipo: 'success',
      texto: areaEditar ? 'Área actualizada' : 'Área creada',
    });
    recargar();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Áreas de conocimiento</h1>
          <p className="text-sm text-gray-500 mt-1">
            Catálogo jerárquico por gran área, área y disciplina
          </p>
        </div>
        <div className="flex gap-2">
          <Boton variant="outline" icono={RefreshCw} onClick={recargar}>
            Refrescar
          </Boton>
          <Boton variant="primary" icono={Plus} onClick={abrirCrear}>
            Nueva área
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
          Cargando áreas de conocimiento...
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
                    Gran Área
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">
                    Área
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">
                    Disciplina
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-700 w-32">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {areas.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-12 text-gray-500">
                      No hay áreas registradas aún.
                      <br />
                      <span className="text-xs">
                        Haz clic en "Nueva área" para crear la primera.
                      </span>
                    </td>
                  </tr>
                ) : (
                  areas.map((area) => (
                    <tr
                      key={area.id}
                      className="border-b border-gray-100 hover:bg-usb-50/40 transition-colors"
                    >
                      <td className="px-4 py-3 text-gray-500 font-mono text-xs">
                        {area.id}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {area.granArea}
                      </td>
                      <td className="px-4 py-3 text-gray-700">{area.area}</td>
                      <td className="px-4 py-3 text-gray-900 font-medium">
                        {area.disciplina}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => abrirEditar(area)}
                            className="p-2 rounded-lg text-usb-600 hover:bg-usb-100 transition-colors"
                            title="Editar"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => abrirEliminar(area)}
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
          setAreaEditar(null);
        }}
        titulo={areaEditar ? 'Editar área de conocimiento' : 'Nueva área de conocimiento'}
        tamaño="md"
      >
        <FormArea
          area={areaEditar}
          onGuardar={alGuardar}
          onCancelar={() => {
            setModalFormulario(false);
            setAreaEditar(null);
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
          ¿Estás seguro que deseas eliminar el área{' '}
          <strong>{areaEliminar?.disciplina}</strong>?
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

export default ListaAreas;