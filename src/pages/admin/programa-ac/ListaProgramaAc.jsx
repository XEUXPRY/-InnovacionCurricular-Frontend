import { useState, useEffect } from 'react';
import { Plus, Trash2, RefreshCw } from 'lucide-react';
import { useProgramaAc } from '../../../hooks/useProgramaAc';
import { programaAcService } from '../../../services/programaAc';
import { programasService } from '../../../services/programas'; // Asegúrate que exista
import { areasConocimientoService } from '../../../services/areasConocimiento';
import Boton from '../../../components/ui/Boton';
import Modal from '../../../components/ui/Modal';
import Alerta from '../../../components/ui/Alerta';

const ListaProgramaAc = () => {
  const { asignaciones, cargando, error, recargar } = useProgramaAc();
  
  // Estados para las listas de los Selects
  const [programas, setProgramas] = useState([]);
  const [areas, setAreas] = useState([]);
  
  // Estados del Modal
  const [modalAbierto, setModalAbierto] = useState(false);
  const [form, setForm] = useState({ programa: '', areaConocimiento: '' });
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  // Cargar los datos de los selects al iniciar
  useEffect(() => {
    const cargarDatosSelects = async () => {
      try {
        const [dataProgramas, dataAreas] = await Promise.all([
          programasService.obtenerTodos(),
          areasConocimientoService.obtenerTodos()
        ]);
        setProgramas(dataProgramas);
        setAreas(dataAreas);
      } catch (err) {
        console.error("Error al cargar selects", err);
      }
    };
    cargarDatosSelects();
  }, []);

  // Funciones auxiliares para mostrar nombres en vez de IDs
  const getNombrePrograma = (id) => programas.find(p => p.id === id)?.nombre || `ID: ${id}`;
  const getNombreArea = (id) => areas.find(a => a.id === id)?.disciplina || `ID: ${id}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.programa || !form.areaConocimiento) return;

    setGuardando(true);
    setErrorServidor(null);
    try {
      await programaAcService.crear(Number(form.programa), Number(form.areaConocimiento));
      setMensaje({ tipo: 'success', texto: 'Área asignada correctamente al programa' });
      setModalAbierto(false);
      setForm({ programa: '', areaConocimiento: '' });
      recargar();
    } catch (err) {
      // Capturamos el error 400 si la pareja ya existe
      setErrorServidor(err.response?.data?.message || 'Error al asignar. Verifica si ya existe.');
    } finally {
      setGuardando(false);
    }
  };

  const handleEliminar = async (programaId, areaId) => {
    if (!window.confirm('¿Seguro que deseas quitar esta asignación?')) return;
    try {
      await programaAcService.eliminar(programaId, areaId);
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
          <h1 className="text-2xl font-bold text-gray-900">Asignar Áreas a Programas</h1>
          <p className="text-sm text-gray-500 mt-1">Gestión de relación Programa ↔ Área de Conocimiento</p>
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

      {!cargando && !error && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Programa</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Área de Conocimiento (Disciplina)</th>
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
                  <tr key={`${item.programa}-${item.areaConocimiento}`} className="border-b border-gray-100 hover:bg-usb-50/40">
                    <td className="px-4 py-3 text-gray-900 font-medium">{getNombrePrograma(item.programa)}</td>
                    <td className="px-4 py-3 text-gray-600">{getNombreArea(item.areaConocimiento)}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end">
                        <button
                          onClick={() => handleEliminar(item.programa, item.areaConocimiento)}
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

      {/* Modal de Asignación */}
      <Modal abierto={modalAbierto} onCerrar={() => setModalAbierto(false)} titulo="Asignar Área a Programa">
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
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Área de Conocimiento</label>
            <select
              value={form.areaConocimiento}
              onChange={(e) => setForm({ ...form, areaConocimiento: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:border-usb-500 focus:ring-usb-200"
              required
            >
              <option value="">Selecciona un área...</option>
              {areas.map(a => (
                <option key={a.id} value={a.id}>{a.granArea} - {a.disciplina}</option>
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

export default ListaProgramaAc;