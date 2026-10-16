import { useState } from 'react';
import { Plus, Edit, Trash2, RefreshCw } from 'lucide-react';
import { useProgramas } from '../../../hooks/useProgramas';
import { useFacultades } from '../../../hooks/useFacultades';
import { programasService } from '../../../services/programas';
import Boton from '../../../components/ui/Boton';
import Modal from '../../../components/ui/Modal';
import Alerta from '../../../components/ui/Alerta';
import FormPrograma from './FormPrograma';

const formatoFecha = (fecha) => (fecha ? String(fecha).slice(0, 10) : '—');

const ListaProgramas = () => {
  const { programas, cargando, error, recargar } = useProgramas();
  const { facultades } = useFacultades();
  const [modalFormulario, setModalFormulario] = useState(false);
  const [programaEditar, setProgramaEditar] = useState(null);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [programaEliminar, setProgramaEliminar] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  const nombreFacultad = (id) =>
    facultades.find((f) => f.id === id)?.nombre || `Facultad #${id}`;

  const abrirCrear = () => {
    setProgramaEditar(null);
    setModalFormulario(true);
  };

  const abrirEditar = (programa) => {
    setProgramaEditar(programa);
    setModalFormulario(true);
  };

  const abrirEliminar = (programa) => {
    setProgramaEliminar(programa);
    setModalEliminar(true);
  };

  const confirmarEliminar = async () => {
    try {
      await programasService.eliminar(programaEliminar.id);
      setMensaje({ tipo: 'success', texto: 'Programa eliminado correctamente' });
      setModalEliminar(false);
      setProgramaEliminar(null);
      recargar();
    } catch {
      setMensaje({ tipo: 'error', texto: 'No se pudo eliminar el programa' });
    }
  };

  const alGuardar = () => {
    setModalFormulario(false);
    setProgramaEditar(null);
    setMensaje({
      tipo: 'success',
      texto: programaEditar ? 'Programa actualizado' : 'Programa creado',
    });
    recargar();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Programas académicos</h1>
          <p className="text-sm text-gray-500 mt-1">
            Oferta académica de cada facultad
          </p>
        </div>
        <div className="flex gap-2">
          <Boton variant="outline" icono={RefreshCw} onClick={recargar}>
            Refrescar
          </Boton>
          <Boton variant="primary" icono={Plus} onClick={abrirCrear}>
            Nuevo programa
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
          Cargando programas...
        </div>
      )}
      {!cargando && !error && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-14">
                    ID
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">
                    Nombre
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-32">
                    Tipo
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-28">
                    Nivel
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">
                    Facultad
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-40">
                    Fechas
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-700 w-24">
                    Cohortes
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-700 w-28">
                    Graduados
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-32">
                    Ciudad
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-700 w-24">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {programas.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="px-4 py-10 text-center text-gray-400">
                      No hay programas registrados aún.
                      <br />
                      <span className="text-xs">
                        Haz clic en "Nuevo programa" para crear el primero.
                      </span>
                    </td>
                  </tr>
                ) : (
                  programas.map((programa) => (
                    <tr
                      key={programa.id}
                      className="border-b border-gray-100 hover:bg-usb-50/40 transition-colors"
                    >
                      <td className="px-4 py-3 text-gray-500 font-mono text-xs">
                        {programa.id}
                      </td>
                      <td className="px-4 py-3 text-gray-900 font-medium">
                        {programa.nombre}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-usb-50 text-usb-700 border border-usb-100">
                          {programa.tipo}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
                          {programa.nivel}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {nombreFacultad(programa.facultad)}
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-500">
                        <div>
                          Creación: {formatoFecha(programa.fechaCreacion)}
                        </div>
                        <div>Cierre: {formatoFecha(programa.fechaCierre)}</div>
                        <div>
                          Act.: {formatoFecha(programa.fechaActualizacion)}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right text-gray-700">
                        {programa.numeroCohortes}
                      </td>
                      <td className="px-4 py-3 text-right text-gray-700">
                        {programa.cantGraduados}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {programa.ciudad}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => abrirEditar(programa)}
                            className="p-2 rounded-lg text-usb-600 hover:bg-usb-100 transition-colors"
                            title="Editar"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => abrirEliminar(programa)}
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
          setProgramaEditar(null);
        }}
        titulo={programaEditar ? 'Editar programa' : 'Nuevo programa'}
        tamaño="lg"
      >
        <FormPrograma
          programa={programaEditar}
          onGuardar={alGuardar}
          onCancelar={() => {
            setModalFormulario(false);
            setProgramaEditar(null);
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
          ¿Estás seguro que deseas eliminar el programa{' '}
          <strong>{programaEliminar?.nombre}</strong>?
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

export default ListaProgramas;


