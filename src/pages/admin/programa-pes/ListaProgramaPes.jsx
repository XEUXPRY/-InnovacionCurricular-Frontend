import { useState, useEffect } from 'react';
import { Plus, Trash2, RefreshCw } from 'lucide-react';
import { useProgramaPes } from '../../../hooks/useProgramaPes';
import { programaPeService } from '../../../services/programaPe';
import { programasService } from '../../../services/programas';
import { practicasEstrategiasService } from '../../../services/practicasEstrategias';
import Boton from '../../../components/ui/Boton';
import Modal from '../../../components/ui/Modal';
import Alerta from '../../../components/ui/Alerta';

const ListaProgramaPes = () => {
  const { asignaciones, cargando, error, recargar } = useProgramaPes();
  
  const [programas, setProgramas] = useState([]);
  const [practicas, setPracticas] = useState([]);
  
  const [modalAbierto, setModalAbierto] = useState(false);
  const [form, setForm] = useState({ programa: '', practicaEstrategia: '' });
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  // Cargar los datos para los selects
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const [dataProgramas, dataPracticas] = await Promise.all([
          programasService.obtenerTodos(),
          practicasEstrategiasService.obtenerTodos()
        ]);
        setProgramas(dataProgramas);
        setPracticas(dataPracticas);
      } catch (err) {
        console.error("Error al cargar selects", err);
      }
    };
    cargarDatos();
  }, []);

  // Funciones para mostrar nombres en vez de IDs en la tabla
  const getNombrePrograma = (id) => programas.find(p => p.id === id)?.nombre || `ID: ${id}`;
  const getNombrePractica = (id) => practicas.find(p => p.id === id)?.nombre || `ID: ${id}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.programa || !form.practicaEstrategia) {
      setErrorServidor('Debes seleccionar ambos campos');
      return;
    }

    setGuardando(true);
    setErrorServidor(null);
    try {
      await programaPeService.crear(Number(form.programa), Number(form.practicaEstrategia));
      setMensaje({ tipo: 'success', texto: 'Práctica asignada correctamente al programa' });
      setModalAbierto(false);
      setForm({ programa: '', practicaEstrategia: '' });
      recargar();
    } catch (err) {
      // Capturamos el error 400 si la pareja ya existe (el backend devuelve un message)
      setErrorServidor(err.response?.data?.message || 'Error al asignar. Verifica si ya existe.');
    } finally {
      setGuardando(false);
    }
  };

  const handleEliminar = async (programaId, practicaId) => {
    if (!window.confirm('¿Seguro que deseas quitar esta asignación?')) return;
    try {
      await programaPeService.eliminar(programaId, practicaId);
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
          <h1 className="text-2xl font-bold text-gray-900">Asignar Prácticas a Programas</h1>
          <p className="text-sm text-gray-500 mt-1">Gestión de relación Programa ↔ Práctica/Estrategia</p>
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
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Programa</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Práctica / Estrategia</th>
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
                  <tr key={`${item.programa}-${item.practicaEstrategia}`} className="border-b border-gray-100 hover:bg-usb-50/40">
                    <td className="px-4 py-3 text-gray-900 font-medium">{getNombrePrograma(item.programa)}</td>
                    <td className="px-4 py-3 text-gray-600">{getNombrePractica(item.practicaEstrategia)}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end">
                        <button
                          onClick={() => handleEliminar(item.programa, item.practicaEstrategia)}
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

      <Modal abierto={modalAbierto} onCerrar={() => setModalAbierto(false)} titulo="Asignar Práctica a Programa">
        <form onSubmit={handleSubmit} className="space-y-4">
          {errorServidor && <Alerta tipo="error" onCerrar={() => setErrorServidor(null)}>{errorServidor}</Alerta>}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Programa</label>
            <select
              value={form.programa}
              onChange={(e) => setForm({ ...form, programa: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:border-usb-500 focus:ring-usb-200"
              required
            >
              <option value="">Selecciona un programa...</option>
              {programas.map(p => (
                <option key={p.id} value={p.id}>{p.nombre}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Práctica / Estrategia</label>
            <select
              value={form.practicaEstrategia}
              onChange={(e) => setForm({ ...form, practicaEstrategia: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:border-usb-500 focus:ring-usb-200"
              required
            >
              <option value="">Selecciona una práctica...</option>
              {practicas.map(pr => (
                <option key={pr.id} value={pr.id}>{pr.nombre}</option>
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

export default ListaProgramaPes;