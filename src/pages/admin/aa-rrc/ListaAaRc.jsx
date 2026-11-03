import { useState, useEffect } from 'react';
import { Plus, Trash2, RefreshCw } from 'lucide-react';
import { useAaRc } from '../../../hooks/useAaRc';
import { aaRcService } from '../../../services/aaRc';
import { activAcademicasService } from '../../../services/activAcademicas';
import { registroCalificadosService } from '../../../services/registroCalificados';
import { Boton, Modal, Alerta, Input } from '../../../components/ui';

const ListaAaRc = () => {
  const { asignaciones, cargando, error, recargar } = useAaRc();
  
  const [actividades, setActividades] = useState([]);
  const [registros, setRegistros] = useState([]);
  
  const [modalAbierto, setModalAbierto] = useState(false);
  // 👇 Agregamos componente y semestre al estado inicial
  const [form, setForm] = useState({ 
    activAcademica: '', 
    registroCalificado: '', 
    componente: '', 
    semestre: '' 
  });
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  // Cargar datos para los Selects
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const [dataActividades, dataRegistros] = await Promise.all([
          activAcademicasService.obtenerTodos(),
          registroCalificadosService.obtenerTodos()
        ]);
        setActividades(dataActividades);
        setRegistros(dataRegistros);
      } catch (err) {
        console.error("Error al cargar selects", err);
      }
    };
    cargarDatos();
  }, []);

  // Funciones para cruzar IDs con Nombres
  const getNombreActividad = (id) => actividades.find(a => a.id === id)?.nombre || `ID: ${id}`;
  
  const getNombreRegistro = (id) => {
    const reg = registros.find(r => r.codigo === id);
    return reg ? `Código: ${reg.codigo}` : `ID: ${id}`;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrorServidor(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.activAcademica || !form.registroCalificado || !form.componente || !form.semestre) {
      setErrorServidor('Todos los campos son obligatorios');
      return;
    }

    setGuardando(true);
    setErrorServidor(null);
    try {
      await aaRcService.crear(
        Number(form.activAcademica), 
        Number(form.registroCalificado),
        form.componente,
        form.semestre
      );
      setMensaje({ tipo: 'success', texto: 'Actividad asignada correctamente' });
      setModalAbierto(false);
      setForm({ activAcademica: '', registroCalificado: '', componente: '', semestre: '' });
      recargar();
    } catch (err) {
      setErrorServidor(err.response?.data?.message || 'Error al asignar. Verifica si ya existe.');
    } finally {
      setGuardando(false);
    }
  };

  const handleEliminar = async (activId, registroId) => {
    if (!window.confirm('¿Seguro que deseas quitar esta asignación?')) return;
    try {
      await aaRcService.eliminar(activId, registroId);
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
          <h1 className="text-2xl font-bold text-gray-900">Asignar Actividades a Registros Calificados</h1>
          <p className="text-sm text-gray-500 mt-1">Gestión de Actividad Académica ↔ Registro Calificado</p>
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
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Actividad Académica</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Registro Calificado</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Componente</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Semestre</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-700 w-32">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {asignaciones.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-12 text-gray-500">No hay asignaciones registradas.</td>
                </tr>
              ) : (
                asignaciones.map((item) => (
                  <tr key={`${item.activAcademica}-${item.registroCalificado}`} className="border-b border-gray-100 hover:bg-usb-50/40">
                    <td className="px-4 py-3 text-gray-900 font-medium">{getNombreActividad(item.activAcademica)}</td>
                    <td className="px-4 py-3 text-gray-600">{getNombreRegistro(item.registroCalificado)}</td>
                    <td className="px-4 py-3 text-gray-600">
                      <span className="bg-usb-100 text-usb-700 px-2 py-1 rounded text-xs">{item.componente}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{item.semestre}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end">
                        <button
                          onClick={() => handleEliminar(item.activAcademica, item.registroCalificado)}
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

      <Modal abierto={modalAbierto} onCerrar={() => setModalAbierto(false)} titulo="Asignar Actividad a Registro">
        <form onSubmit={handleSubmit} className="space-y-4">
          {errorServidor && <Alerta tipo="error" onCerrar={() => setErrorServidor(null)}>{errorServidor}</Alerta>}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Actividad Académica</label>
            <select
              name="activAcademica"
              value={form.activAcademica}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:border-usb-500 focus:ring-usb-200"
              required
            >
              <option value="">Selecciona una actividad...</option>
              {actividades.map(a => (
                <option key={a.id} value={a.id}>{a.nombre}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Registro Calificado</label>
            <select
              name="registroCalificado"
              value={form.registroCalificado}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:border-usb-500 focus:ring-usb-200"
              required
            >
              <option value="">Selecciona un registro calificado...</option>
              {registros.map(r => (
                <option key={r.codigo} value={r.codigo}>Código: {r.codigo}</option>
              ))}
            </select>
          </div>

          {/* 👇 Nuevos campos de texto */}
          <Input
            label="Componente"
            name="componente"
            value={form.componente}
            onChange={handleChange}
            placeholder="Ej: Básico, Profesional, Electivo"
            required
          />

          <Input
            label="Semestre"
            name="semestre"
            value={form.semestre}
            onChange={handleChange}
            placeholder="Ej: 2024-1, Primero, Segundo"
            required
          />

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

export default ListaAaRc;