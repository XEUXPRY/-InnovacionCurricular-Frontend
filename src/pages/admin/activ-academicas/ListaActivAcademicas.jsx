import { useState } from 'react';
import { Plus, Edit, Trash2, RefreshCw } from 'lucide-react';
import { useActivAcademicas } from '../../../hooks/useActivAcademicas';
import { useProgramas } from '../../../hooks/useProgramas';
import { activAcademicasService } from '../../../services/activAcademicas';
import Boton from '../../../components/ui/Boton';
import Modal from '../../../components/ui/Modal';
import Alerta from '../../../components/ui/Alerta';
import FormActivAcademica from './FormActivAcademica';

const ListaActivAcademicas = () => {
  const { items, cargando, error, recargar } = useActivAcademicas();
  const { programas } = useProgramas();
  const [modalFormulario, setModalFormulario] = useState(false);
  const [itemEditar, setItemEditar] = useState(null);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [itemEliminar, setItemEliminar] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  const nombrePrograma = (id) =>
    programas.find((p) => p.id === id)?.nombre || `Programa #${id}`;

  const abrirCrear = () => {
    setItemEditar(null);
    setModalFormulario(true);
  };

  const abrirEditar = (item) => {
    setItemEditar(item);
    setModalFormulario(true);
  };

  const abrirEliminar = (item) => {
    setItemEliminar(item);
    setModalEliminar(true);
  };

  const confirmarEliminar = async () => {
    try {
      await activAcademicasService.eliminar(itemEliminar.id);
      setMensaje({
        tipo: 'success',
        texto: 'Actividad académica eliminada correctamente',
      });
      setModalEliminar(false);
      setItemEliminar(null);
      recargar();
    } catch {
      setMensaje({
        tipo: 'error',
        texto: 'No se pudo eliminar la actividad académica',
      });
    }
  };

  const alGuardar = () => {
    setModalFormulario(false);
    setItemEditar(null);
    setMensaje({
      tipo: 'success',
      texto: itemEditar ? 'Actividad académica actualizada' : 'Actividad académica creada',
    });
    recargar();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Actividades académicas</h1>
          <p className="text-sm text-gray-500 mt-1">
            Actividades académicas y sus diseños curriculares asociados
          </p>
        </div>
        <div className="flex gap-2">
          <Boton variant="outline" icono={RefreshCw} onClick={recargar}>
            Refrescar
          </Boton>
          <Boton variant="primary" icono={Plus} onClick={abrirCrear}>
            Nueva actividad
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
          Cargando actividades académicas...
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
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-24">
                    Créditos
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-24">
                    HAcom
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-24">
                    HIndep
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-28">
                    Tipo
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-32">
                    Área formación
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-24">
                    Idioma
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-20">
                    Espejo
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
                {items.length === 0 ? (
                  <tr>
                    <td colSpan={11} className="px-4 py-10 text-center text-gray-400">
                      No hay actividades académicas aún.
                      <br />
                      <span className="text-xs">
                        Haz clic en "Nueva actividad" para crear la primera.
                      </span>
                    </td>
                  </tr>
                ) : (
                  items.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-gray-100 hover:bg-usb-50/40 transition-colors"
                    >
                      <td className="px-4 py-3 text-gray-500 font-mono text-xs">
                        {item.id}
                      </td>
                      <td className="px-4 py-3 text-gray-900 font-medium">
                        {item.nombre}
                      </td>
                      <td className="px-4 py-3 text-right text-gray-700">
                        {item.numCreditos}
                      </td>
                      <td className="px-4 py-3 text-right text-gray-700">
                        {item.hAcom}
                      </td>
                      <td className="px-4 py-3 text-right text-gray-700">
                        {item.hIndep}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-usb-50 text-usb-700 border border-usb-100">
                          {item.tipo}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {item.areaFormacion}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {item.idioma}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {item.espejo ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-100">
                            Sí
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-500 border border-gray-200">
                            No
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {nombrePrograma(item.disenio)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => abrirEditar(item)}
                            className="p-2 rounded-lg text-usb-600 hover:bg-usb-100 transition-colors"
                            title="Editar"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => abrirEliminar(item)}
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
          setItemEditar(null);
        }}
        titulo={itemEditar ? 'Editar actividad académica' : 'Nueva actividad académica'}
        tamaño="lg"
      >
        <FormActivAcademica
          entidad={itemEditar}
          onGuardar={alGuardar}
          onCancelar={() => {
            setModalFormulario(false);
            setItemEditar(null);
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
          ¿Estás seguro que deseas eliminar la actividad académica{' '}
          <strong>{itemEliminar?.nombre}</strong>?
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

export default ListaActivAcademicas;


