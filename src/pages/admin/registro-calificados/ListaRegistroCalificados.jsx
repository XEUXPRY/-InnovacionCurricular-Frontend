import { useState } from 'react';
import { Plus, Edit, Trash2, RefreshCw } from 'lucide-react';
import { useRegistroCalificados } from '../../../hooks/useRegistroCalificados';
import { useProgramas } from '../../../hooks/useProgramas';
import { registroCalificadosService } from '../../../services/registroCalificados';
import Boton from '../../../components/ui/Boton';
import Modal from '../../../components/ui/Modal';
import Alerta from '../../../components/ui/Alerta';
import FormRegistroCalificado from './FormRegistroCalificado';

const formatoFecha = (fecha) => (fecha ? String(fecha).slice(0, 10) : '—');

const ListaRegistroCalificados = () => {
  const { registros, cargando, error, recargar } = useRegistroCalificados();
  const { programas } = useProgramas();
  const [modalFormulario, setModalFormulario] = useState(false);
  const [registroEditar, setRegistroEditar] = useState(null);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [registroEliminar, setRegistroEliminar] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  const nombrePrograma = (id) =>
    programas.find((p) => p.id === id)?.nombre || `Programa #${id}`;

  const abrirCrear = () => {
    setRegistroEditar(null);
    setModalFormulario(true);
  };

  const abrirEditar = (registro) => {
    setRegistroEditar(registro);
    setModalFormulario(true);
  };

  const abrirEliminar = (registro) => {
    setRegistroEliminar(registro);
    setModalEliminar(true);
  };

  const confirmarEliminar = async () => {
    try {
      await registroCalificadosService.eliminar(registroEliminar.codigo);
      setMensaje({
        tipo: 'success',
        texto: 'Registro calificado eliminado correctamente',
      });
      setModalEliminar(false);
      setRegistroEliminar(null);
      recargar();
    } catch {
      setMensaje({
        tipo: 'error',
        texto: 'No se pudo eliminar el registro calificado',
      });
    }
  };

  const alGuardar = () => {
    setModalFormulario(false);
    setRegistroEditar(null);
    setMensaje({
      tipo: 'success',
      texto: registroEditar ? 'Registro calificado actualizado' : 'Registro calificado creado',
    });
    recargar();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Registros calificados</h1>
          <p className="text-sm text-gray-500 mt-1">
            Registros de calificación por programa académico
          </p>
        </div>
        <div className="flex gap-2">
          <Boton variant="outline" icono={RefreshCw} onClick={recargar}>
            Refrescar
          </Boton>
          <Boton variant="primary" icono={Plus} onClick={abrirCrear}>
            Nuevo registro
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
          Cargando registros calificados...
        </div>
      )}
      {!cargando && !error && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-20">
                    Código
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">
                    Programa
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-32">
                    Créditos
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-32">
                    Horas Acad.
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-32">
                    Horas Ind.
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-40">
                    Metodología
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-40">
                    Fechas
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-700 w-28">
                    Duración
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-32">
                    Título
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-700 w-24">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {registros.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="px-4 py-10 text-center text-gray-400">
                      No hay registros calificados aún.
                      <br />
                      <span className="text-xs">
                        Haz clic en "Nuevo registro" para crear el primero.
                      </span>
                    </td>
                  </tr>
                ) : (
                  registros.map((registro) => (
                    <tr
                      key={registro.codigo}
                      className="border-b border-gray-100 hover:bg-usb-50/40 transition-colors"
                    >
                      <td className="px-4 py-3 text-gray-500 font-mono text-xs">
                        {registro.codigo}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {nombrePrograma(registro.programa)}
                      </td>
                      <td className="px-4 py-3 text-right text-gray-700">
                        {registro.cantCreditos}
                      </td>
                      <td className="px-4 py-3 text-right text-gray-700">
                        {registro.horaAcom}
                      </td>
                      <td className="px-4 py-3 text-right text-gray-700">
                        {registro.horaInd}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {registro.metodologia}
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-500">
                        <div>
                          Inicio: {formatoFecha(registro.fechaInicio)}
                        </div>
                        <div>Fin: {formatoFecha(registro.fechaFin)}</div>
                      </td>
                      <td className="px-4 py-3 text-right text-gray-700">
                        {registro.duracionAnios} años / {registro.duracionSemestres} sem.
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {registro.tipoTitulacion}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => abrirEditar(registro)}
                            className="p-2 rounded-lg text-usb-600 hover:bg-usb-100 transition-colors"
                            title="Editar"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => abrirEliminar(registro)}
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
          setRegistroEditar(null);
        }}
        titulo={registroEditar ? 'Editar registro calificado' : 'Nuevo registro calificado'}
        tamaño="lg"
      >
        <FormRegistroCalificado
          registro={registroEditar}
          onGuardar={alGuardar}
          onCancelar={() => {
            setModalFormulario(false);
            setRegistroEditar(null);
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
          ¿Estás seguro que deseas eliminar el registro calificado con código{' '}
          <strong>{registroEliminar?.codigo}</strong>?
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

export default ListaRegistroCalificados;


