import { useState, useEffect } from 'react';
import { Plus, Trash2, RefreshCw } from 'lucide-react';
import { useEnfoqueRc } from '../../../hooks/useEnfoqueRc';
import { enfoqueRcService } from '../../../services/enfoqueRc';
import { enfoquesService } from '../../../services/enfoques';
import { registroCalificadosService } from '../../../services/registroCalificados';
import { Boton, Modal, Alerta } from '../../../components/ui';

const ListaEnfoqueRc = () => {
  const { asignaciones, cargando, error, recargar } = useEnfoqueRc();
  
  const [enfoques, setEnfoques] = useState([]);
  const [registros, setRegistros] = useState([]);
  
  const [modalAbierto, setModalAbierto] = useState(false);
  const [form, setForm] = useState({ enfoque: '', registroCalificado: '' });
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  // Cargar datos para los Selects
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const [dataEnfoques, dataRegistros] = await Promise.all([
          enfoquesService.obtenerTodos(),
          registroCalificadosService.obtenerTodos()
        ]);
        setEnfoques(dataEnfoques);
        setRegistros(dataRegistros);
      } catch (err) {
        console.error("Error al cargar selects", err);
      }
    };
    cargarDatos();
  }, []);

  // Funciones para cruzar IDs con Nombres en la tabla
  const getNombreEnfoque = (id) => enfoques.find(e => e.id === id)?.nombre || `ID: ${id}`;
  
  const getNombreRegistro = (id) => {
    // Asumiendo que RegistroCalificado usa 'codigo' como PK
    const reg = registros.find(r => r.codigo === id);
    return reg ? `Código: ${reg.codigo} - ${reg.metodologia}` : `ID: ${id}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.enfoque || !form.registroCalificado) {
      setErrorServidor('Debes seleccionar ambos campos');
      return;
    }

    setGuardando(true);
    setErrorServidor(null);
    try {
      await enfoqueRcService.crear(Number(form.enfoque), Number(form.registroCalificado));
      setMensaje({ tipo: 'success', texto: 'Enfoque asignado correctamente al registro calificado' });
      setModalAbierto(false);
      setForm({ enfoque: '', registroCalificado: '' });
      recargar();
    } catch (err) {
      setErrorServidor(err.response?.data?.message || 'Error al asignar. Verifica si ya existe.');
    } finally {
      setGuardando(false);
    }
  };

  const handleEliminar = async (enfoqueId, registroId) => {
    if (!window.confirm('¿Seguro que deseas quitar esta asignación?')) return;
    try {
      await enfoqueRcService.eliminar(enfoqueId, registroId);
      setMensaje({ tipo: 'success', texto: 'Asignación eliminada' });
      recargar();
    } catch (err) {
      setMensaje({ tipo: 'error', texto: 'Error al eliminar' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Asignar Enfoques a Registros Calificados</h1>
          <p className="text-sm text-gray-500 mt-1">Gestión de relación Enfoque ↔ Registro Calificado</p>
        </div>
        <div className="flex gap-2">
          <Boton variant="outline" icono={RefreshCw} onClick={recargar}>Refrescar</Boton>
          <Boton variant="primary" icono={Plus} onClick={() => setModalAbierto(true)}>Nueva Asignación</Boton>
        </div>
      </div>

      {mensaje && (
        <div className="mb-4">
          <Alerta tipo={mensaje.tipo} onCerrar={() => setMensaje(null)}>{mensaje.texto}</Alerta>
        </div>
      )}

      {cargando && <div className="text-center py-16 text-gray-500">Cargando asignaciones...</div>}
      
      {!cargando && error && (
        <div className="mb-4">
          <Alerta tipo="error">Error al cargar los datos: {error}</Alerta>
        </div>
      )}

      {!cargando && !error && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Enfoque</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Registro Calificado</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-700 w-32">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {asignaciones.length === 0 ? (
                <tr>
                  <td colSpan={3} className="text-center py-12 text-gray-500">No hay asignaciones registradas.</td>
                </tr>
              ) : (
                asignaciones.map((item) => (
                  <tr key={`${item.enfoque}-${item.registroCalificado}`} className="border-b border-gray-100 hover:bg-usb-50/40">
                    <td className="px-4 py-3 text-gray-900 font-medium">{getNombreEnfoque(item.enfoque)}</td>
                    <td className="px-4 py-3 text-gray-600">{getNombreRegistro(item.registroCalificado)}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end">
                        <button
                          onClick={() => handleEliminar(item.enfoque, item.registroCalificado)}
                          className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                          title="Quitar asignación"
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
      )}

      <Modal abierto={modalAbierto} onCerrar={() => setModalAbierto(false)} titulo="Asignar Enfoque a Registro Calificado">
        <form onSubmit={handleSubmit} className="space-y-4">
          {errorServidor && <Alerta tipo="error" onCerrar={() => setErrorServidor(null)}>{errorServidor}</Alerta>}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Enfoque</label>
            <select
              value={form.enfoque}
              onChange={(e) => setForm({ ...form, enfoque: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:border-usb-500 focus:ring-usb-200"
              required
            >
              <option value="">Selecciona un enfoque...</option>
              {enfoques.map(e => (
                <option key={e.id} value={e.id}>{e.nombre}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Registro Calificado</label>
            <select
              value={form.registroCalificado}
              onChange={(e) => setForm({ ...form, registroCalificado: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:border-usb-500 focus:ring-usb-200"
              required
            >
              <option value="">Selecciona un registro calificado...</option>
              {registros.map(r => (
                <option key={r.codigo} value={r.codigo}>Código: {r.codigo} - {r.metodologia}</option>
              ))}
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <Boton variant="secondary" onClick={() => setModalAbierto(false)}>Cancelar</Boton>
            <Boton type="submit" variant="primary" disabled={guardando}>
              {guardando ? 'Asignando...' : 'Asignar'}
            </Boton>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ListaEnfoqueRc;