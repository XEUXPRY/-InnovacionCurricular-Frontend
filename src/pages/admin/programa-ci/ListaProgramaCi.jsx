import { useState, useEffect } from 'react';
import { Plus, Trash2, RefreshCw } from 'lucide-react';
import { useProgramaCi } from '../../../hooks/useProgramaCi';
import { programaCiService } from '../../../services/programaCi';
import { programasService } from '../../../services/programas';
import { carInnovacionesService } from '../../../services/carInnovaciones';
import { Boton, Modal, Alerta } from '../../../components/ui';

const ListaProgramaCi = () => {
  const { asignaciones, cargando, error, recargar } = useProgramaCi();
  
  const [programas, setProgramas] = useState([]);
  const [caracteristicas, setCaracteristicas] = useState([]);
  
  const [modalAbierto, setModalAbierto] = useState(false);
  const [form, setForm] = useState({ programa: '', carInnovacion: '' });
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  // Cargar datos para los Selects
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const [dataProgramas, dataCaracteristicas] = await Promise.all([
          programasService.obtenerTodos(),
          carInnovacionesService.obtenerTodos()
        ]);
        setProgramas(dataProgramas);
        setCaracteristicas(dataCaracteristicas);
      } catch (err) {
        console.error("Error al cargar selects", err);
      }
    };
    cargarDatos();
  }, []);

  // Funciones para cruzar IDs con Nombres en la tabla
  const getNombrePrograma = (id) => programas.find(p => p.id === id)?.nombre || `ID: ${id}`;
  const getNombreCaracteristica = (id) => caracteristicas.find(c => c.id === id)?.nombre || `ID: ${id}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.programa || !form.carInnovacion) {
      setErrorServidor('Debes seleccionar ambos campos');
      return;
    }

    setGuardando(true);
    setErrorServidor(null);
    try {
      await programaCiService.crear(Number(form.programa), Number(form.carInnovacion));
      setMensaje({ tipo: 'success', texto: 'Característica asignada correctamente al programa' });
      setModalAbierto(false);
      setForm({ programa: '', carInnovacion: '' });
      recargar();
    } catch (err) {
      // Captura el error si la relación ya existe
      setErrorServidor(err.response?.data?.message || 'Error al asignar. Verifica si ya existe.');
    } finally {
      setGuardando(false);
    }
  };

  const handleEliminar = async (programaId, carId) => {
    if (!window.confirm('¿Seguro que deseas quitar esta asignación?')) return;
    try {
      await programaCiService.eliminar(programaId, carId);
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
          <h1 className="text-2xl font-bold text-gray-900">Asignar Características a Programas</h1>
          <p className="text-sm text-gray-500 mt-1">Gestión de relación Programa ↔ Característica de Innovación</p>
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
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Característica de Innovación</th>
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
                  <tr key={`${item.programa}-${item.carInnovacion}`} className="border-b border-gray-100 hover:bg-usb-50/40">
                    <td className="px-4 py-3 text-gray-900 font-medium">{getNombrePrograma(item.programa)}</td>
                    <td className="px-4 py-3 text-gray-600">{getNombreCaracteristica(item.carInnovacion)}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end">
                        <button
                          onClick={() => handleEliminar(item.programa, item.carInnovacion)}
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

      <Modal abierto={modalAbierto} onCerrar={() => setModalAbierto(false)} titulo="Asignar Característica a Programa">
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
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Característica de Innovación</label>
            <select
              value={form.carInnovacion}
              onChange={(e) => setForm({ ...form, carInnovacion: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:border-usb-500 focus:ring-usb-200"
              required
            >
              <option value="">Selecciona una característica...</option>
              {caracteristicas.map(c => (
                <option key={c.id} value={c.id}>{c.nombre}</option>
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

export default ListaProgramaCi;