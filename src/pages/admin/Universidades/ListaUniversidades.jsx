import { useState } from 'react';
import { Plus, Edit, Trash2, RefreshCw, Building2, MapPin } from 'lucide-react';
import { useUniversidades } from '../../../hooks/useUniversidades';
import { universidadesService } from '../../../services/universidades';
import Boton from '../../../components/ui/Boton';
import Modal from '../../../components/ui/Modal';
import Alerta from '../../../components/ui/Alerta';
import FormUniversidad from './FormUniversidad';

const ListaUniversidades = () => {
  const { universidades, cargando, error, recargar } = useUniversidades();
  const [modalFormulario, setModalFormulario] = useState(false);
  const [universidadEditar, setUniversidadEditar] = useState(null);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [universidadEliminar, setUniversidadEliminar] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  const abrirCrear = () => {
    setUniversidadEditar(null);
    setModalFormulario(true);
  };

  const abrirEditar = (universidad) => {
    setUniversidadEditar(universidad);
    setModalFormulario(true);
  };

  const abrirEliminar = (universidad) => {
    setUniversidadEliminar(universidad);
    setModalEliminar(true);
  };

  const confirmarEliminar = async () => {
    try {
      await universidadesService.eliminar(universidadEliminar.id);
      setMensaje({ tipo: 'success', texto: 'Universidad eliminada correctamente' });
      setModalEliminar(false);
      setUniversidadEliminar(null);
      recargar();
    } catch {
      setMensaje({ tipo: 'error', texto: 'No se pudo eliminar la universidad' });
    }
  };

  const alGuardar = () => {
    setModalFormulario(false);
    setUniversidadEditar(null);
    setMensaje({
      tipo: 'success',
      texto: universidadEditar ? 'Universidad actualizada' : 'Universidad creada',
    });
    recargar();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Universidades y sedes</h1>
          <p className="text-sm text-gray-500 mt-1">
            Sedes y seccionales de la universidad en diferentes ciudades del país
          </p>
        </div>
        <div className="flex gap-2">
          <Boton variant="outline" icono={RefreshCw} onClick={recargar}>
            Refrescar
          </Boton>
          <Boton variant="primary" icono={Plus} onClick={abrirCrear}>
            Nueva universidad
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
          Cargando universidades...
        </div>
      )}

      {!cargando && !error && universidades.length === 0 && (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
          <Building2 className="mx-auto text-gray-300 mb-3" size={48} />
          <p className="text-gray-500">No hay universidades registradas aún.</p>
          <p className="text-xs text-gray-400 mt-1">
            Haz clic en "Nueva universidad" para crear la primera.
          </p>
        </div>
      )}

      {!cargando && !error && universidades.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {universidades.map((universidad) => (
            <div
              key={universidad.id}
              className="bg-white rounded-xl border border-gray-200 p-5 hover:border-usb-300 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-usb-100 rounded-lg flex items-center justify-center">
                  <Building2 className="text-usb-600" size={20} />
                </div>
                <span className="inline-block bg-gray-100 text-gray-700 text-xs font-medium px-2 py-1 rounded">
                  {universidad.tipo}
                </span>
              </div>

              <h3 className="font-semibold text-gray-900 mb-2 leading-tight">
                {universidad.nombre}
              </h3>

              <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-4">
                <MapPin size={14} />
                {universidad.ciudad}
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-gray-100">
                <button
                  onClick={() => abrirEditar(universidad)}
                  className="p-2 rounded-lg text-usb-600 hover:bg-usb-100 transition-colors"
                  title="Editar"
                >
                  <Edit size={16} />
                </button>
                <button
                  onClick={() => abrirEliminar(universidad)}
                  className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                  title="Eliminar"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        abierto={modalFormulario}
        onCerrar={() => {
          setModalFormulario(false);
          setUniversidadEditar(null);
        }}
        titulo={universidadEditar ? 'Editar universidad' : 'Nueva universidad'}
      >
        <FormUniversidad
          universidad={universidadEditar}
          onGuardar={alGuardar}
          onCancelar={() => {
            setModalFormulario(false);
            setUniversidadEditar(null);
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
          ¿Estás seguro que deseas eliminar{' '}
          <strong>{universidadEliminar?.nombre}</strong>?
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

export default ListaUniversidades;