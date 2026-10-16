import { useState } from 'react';
import { Plus, Edit, Trash2, RefreshCw, CalendarDays, Building2 } from 'lucide-react';
import { useFacultades } from '../../../hooks/useFacultades';
import { useUniversidades } from '../../../hooks/useUniversidades';
import { facultadesService } from '../../../services/facultades';
import Boton from '../../../components/ui/Boton';
import Modal from '../../../components/ui/Modal';
import Alerta from '../../../components/ui/Alerta';
import FormFacultad from './FormFacultad';

const ListaFacultades = () => {
  const { facultades, cargando, error, recargar } = useFacultades();
  const { universidades } = useUniversidades();
  const [modalFormulario, setModalFormulario] = useState(false);
  const [facultadEditar, setFacultadEditar] = useState(null);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [facultadEliminar, setFacultadEliminar] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  const nombreUniversidad = (id) =>
    universidades.find((u) => u.id === id)?.nombre || `Universidad #${id}`;

  const abrirCrear = () => {
    setFacultadEditar(null);
    setModalFormulario(true);
  };

  const abrirEditar = (facultad) => {
    setFacultadEditar(facultad);
    setModalFormulario(true);
  };

  const abrirEliminar = (facultad) => {
    setFacultadEliminar(facultad);
    setModalEliminar(true);
  };

  const confirmarEliminar = async () => {
    try {
      await facultadesService.eliminar(facultadEliminar.id);
      setMensaje({ tipo: 'success', texto: 'Facultad eliminada correctamente' });
      setModalEliminar(false);
      setFacultadEliminar(null);
      recargar();
    } catch {
      setMensaje({ tipo: 'error', texto: 'No se pudo eliminar la facultad' });
    }
  };

  const alGuardar = () => {
    setModalFormulario(false);
    setFacultadEditar(null);
    setMensaje({
      tipo: 'success',
      texto: facultadEditar ? 'Facultad actualizada' : 'Facultad creada',
    });
    recargar();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Facultades</h1>
          <p className="text-sm text-gray-500 mt-1">
            Unidades académicas de cada universidad registrada
          </p>
        </div>
        <div className="flex gap-2">
          <Boton variant="outline" icono={RefreshCw} onClick={recargar}>
            Refrescar
          </Boton>
          <Boton variant="primary" icono={Plus} onClick={abrirCrear}>
            Nueva facultad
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
          Cargando facultades...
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
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-48">
                    Tipo
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-44">
                    Fecha de fundación
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">
                    Universidad
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-700 w-24">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {facultades.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-10 text-center text-gray-400">
                      No hay facultades registradas aún.
                      <br />
                      <span className="text-xs">
                        Haz clic en "Nueva facultad" para crear la primera.
                      </span>
                    </td>
                  </tr>
                ) : (
                  facultades.map((facultad) => (
                    <tr
                      key={facultad.id}
                      className="border-b border-gray-100 hover:bg-usb-50/40 transition-colors"
                    >
                      <td className="px-4 py-3 text-gray-500 font-mono text-xs">
                        {facultad.id}
                      </td>
                      <td className="px-4 py-3 text-gray-900 font-medium">
                        {facultad.nombre}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-usb-50 text-usb-700 border border-usb-100">
                          {facultad.tipo}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5 text-gray-600">
                          <CalendarDays size={14} />
                          {facultad.fechaFun
                            ? String(facultad.fechaFun).slice(0, 10)
                            : '—'}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5 text-gray-600">
                          <Building2 size={14} />
                          {nombreUniversidad(facultad.universidad)}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => abrirEditar(facultad)}
                            className="p-2 rounded-lg text-usb-600 hover:bg-usb-100 transition-colors"
                            title="Editar"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => abrirEliminar(facultad)}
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
          setFacultadEditar(null);
        }}
        titulo={facultadEditar ? 'Editar facultad' : 'Nueva facultad'}
        tamaño="md"
      >
        <FormFacultad
          facultad={facultadEditar}
          onGuardar={alGuardar}
          onCancelar={() => {
            setModalFormulario(false);
            setFacultadEditar(null);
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
          ¿Estás seguro que deseas eliminar la facultad{' '}
          <strong>{facultadEliminar?.nombre}</strong>?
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

export default ListaFacultades;

