import { useState, useEffect } from 'react';
import { Plus, Trash2, RefreshCw } from 'lucide-react';
import { useAnPrograma } from '../../../hooks/useAnPrograma';
import { anProgramaService } from '../../../services/anPrograma';
import { aspectosNormativosService } from '../../../services/aspectosNormativos';
import { programasService } from '../../../services/programas';
import { Boton, Modal, Alerta } from '../../../components/ui';

const ListaAnPrograma = () => {
  const { asignaciones, cargando, error, recargar } = useAnPrograma();
  
  const [aspectos, setAspectos] = useState([]);
  const [programas, setProgramas] = useState([]);
  
  const [modalAbierto, setModalAbierto] = useState(false);
  const [form, setForm] = useState({ aspectoNormativo: '', programa: '' });
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  // Cargar datos para los Selects
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const [dataAspectos, dataProgramas] = await Promise.all([
          aspectosNormativosService.obtenerTodos(),
          programasService.obtenerTodos()
        ]);
        setAspectos(dataAspectos);
        setProgramas(dataProgramas);
      } catch (err) {
        console.error("Error al cargar selects", err);
      }
    };
    cargarDatos();
  }, []);

  // Funciones para cruzar IDs con Nombres
  const getNombreAspecto = (id) => {
    const aspecto = aspectos.find(a => a.id === id);
    return aspecto ? `${aspecto.tipo} - ${aspecto.descripcion}` : `ID: ${id}`;
  };
  
  const getNombrePrograma = (id) => programas.find(p => p.id === id)?.nombre || `ID: ${id}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.aspectoNormativo || !form.programa) {
      setErrorServidor('Debes seleccionar ambos campos');
      return;
    }

    setGuardando(true);
    setErrorServidor(null);
    try {
      await anProgramaService.crear(Number(form.aspectoNormativo), Number(form.programa));
      setMensaje({ tipo: 'success', texto: 'Aspecto normativo asignado correctamente al programa' });
      setModalAbierto(false);
      setForm({ aspectoNormativo: '', programa: '' });
      recargar();
    } catch (err) {
      // Captura el error si la relación ya existe
      setErrorServidor(err.response?.data?.message || 'Error al asignar. Verifica si ya existe.');
    } finally {
      setGuardando(false);
    }
  };

  const handleEliminar = async (aspectoId, programaId) => {
    if (!window.confirm('¿Seguro que deseas quitar esta asignación?')) return;
    try {
      await anProgramaService.eliminar(aspectoId, programaId);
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
          <h1 className="text-2xl font-bold text-gray-900">Asignar Aspectos Normativos a Programas</h1>
          <p className="text-sm text-gray-500 mt-1">Gestión de relación Aspecto Normativo ↔ Programa</p>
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
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Aspecto Normativo</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Programa</th>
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
                  <tr key={`${item.aspectoNormativo}-${item.programa}`} className="border-b border-gray-100 hover:bg-usb-50/40">
                    <td className="px-4 py-3 text-gray-900 font-medium">{getNombreAspecto(item.aspectoNormativo)}</td>
                    <td className="px-4 py-3 text-gray-600">{getNombrePrograma(item.programa)}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end">
                        <button
                          onClick={() => handleEliminar(item.aspectoNormativo, item.programa)}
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

      <Modal abierto={modalAbierto} onCerrar={() => setModalAbierto(false)} titulo="Asignar Aspecto Normativo a Programa">
        <form onSubmit={handleSubmit} className="space-y-4">
          {errorServidor && <Alerta tipo="error" onCerrar={() => setErrorServidor(null)}>{errorServidor}</Alerta>}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Aspecto Normativo</label>
            <select
              value={form.aspectoNormativo}
              onChange={(e) => setForm({ ...form, aspectoNormativo: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:border-usb-500 focus:ring-usb-200"
              required
            >
              <option value="">Selecciona un aspecto...</option>
              {aspectos.map(a => (
                <option key={a.id} value={a.id}>{a.tipo} - {a.descripcion}</option>
              ))}
            </select>
          </div>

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

export default ListaAnPrograma;