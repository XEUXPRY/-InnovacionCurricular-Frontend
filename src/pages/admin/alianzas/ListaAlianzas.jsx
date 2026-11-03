import { useState, useEffect } from 'react';
import { Plus, Trash2, RefreshCw } from 'lucide-react';
import { useAlianzas } from '../../../hooks/useAlianzas';
import { alianzasService } from '../../../services/alianzas';
import { aliadosService } from '../../../services/aliados';
import { programasService } from '../../../services/programas';
import { docentesService } from '../../../services/docentes';
import { Boton, Modal, Alerta, Input } from '../../../components/ui';

const ListaAlianzas = () => {
  const { alianzas, cargando, error, recargar } = useAlianzas();
  
  const [aliados, setAliados] = useState([]);
  const [programas, setProgramas] = useState([]);
  const [docentes, setDocentes] = useState([]);
  
  const [modalAbierto, setModalAbierto] = useState(false);
  const [form, setForm] = useState({ 
    aliado: '', 
    programa: '', 
    fechaInicio: '', 
    fechaFin: '', 
    docente: '' 
  });
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  // Cargar datos para los Selects
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const [dataAliados, dataProgramas, dataDocentes] = await Promise.all([
          aliadosService.obtenerTodos(),
          programasService.obtenerTodos(),
          docentesService.obtenerTodos()
        ]);
        setAliados(dataAliados);
        setProgramas(dataProgramas);
        setDocentes(dataDocentes);
      } catch (err) {
        console.error("Error al cargar selects", err);
      }
    };
    cargarDatos();
  }, []);

  // Funciones para cruzar IDs con Nombres
  const getNombreAliado = (nit) => aliados.find(a => a.nit === nit)?.razonSocial || `NIT: ${nit}`;
  const getNombrePrograma = (id) => programas.find(p => p.id === id)?.nombre || `ID: ${id}`;
  
  const getNombreDocente = (id) => {
    if (!id) return '-';
    const docente = docentes.find(d => d.id === id);
    return docente ? `${docente.nombres} ${docente.apellidos}` : `ID: ${id}`;
  };

  // Formatear fecha para la tabla (Cortar la 'T' si viene con hora)
  const formatFecha = (fecha) => {
    if (!fecha) return '-';
    return fecha.split('T')[0];
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrorServidor(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.aliado || !form.programa || !form.fechaInicio) {
      setErrorServidor('Aliado, Programa y Fecha de Inicio son obligatorios');
      return;
    }

    setGuardando(true);
    setErrorServidor(null);
    try {
      // Preparamos los datos. Si están vacíos, los enviamos como undefined
      // para que Axios no los incluya en la URL.
      const payload = {
        aliado: form.aliado,
        programa: Number(form.programa),
        fechaInicio: form.fechaInicio,
        fechaFin: form.fechaFin ? form.fechaFin : undefined,
        docente: form.docente ? Number(form.docente) : undefined
      };

      await alianzasService.crear(payload);
      setMensaje({ tipo: 'success', texto: 'Alianza registrada correctamente' });
      setModalAbierto(false);
      setForm({ aliado: '', programa: '', fechaInicio: '', fechaFin: '', docente: '' });
      recargar();
    } catch (err) {
      setErrorServidor(err.response?.data?.message || 'Error al asignar. Verifica si ya existe.');
    } finally {
      setGuardando(false);
    }
  };

  const handleEliminar = async (aliadoId, programaId) => {
    if (!window.confirm('¿Seguro que deseas quitar esta alianza?')) return;
    try {
      await alianzasService.eliminar(aliadoId, programaId);
      setMensaje({ tipo: 'success', texto: 'Alianza eliminada' });
      recargar();
    } catch (err) {
      setMensaje({ tipo: 'error', texto: 'Error al eliminar' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Alianzas Institucionales</h1>
          <p className="text-sm text-gray-500 mt-1">Gestión de Alianzas entre Aliados y Programas</p>
        </div>
        <div className="flex gap-2">
          <Boton variant="outline" icono={RefreshCw} onClick={recargar}>Refrescar</Boton>
          <Boton variant="primary" icono={Plus} onClick={() => setModalAbierto(true)}>Nueva Alianza</Boton>
        </div>
      </div>

      {mensaje && (
        <div className="mb-4">
          <Alerta tipo={mensaje.tipo} onCerrar={() => setMensaje(null)}>{mensaje.texto}</Alerta>
        </div>
      )}

      {cargando && <div className="text-center py-16 text-gray-500">Cargando alianzas...</div>}
      
      {!cargando && error && (
        <div className="mb-4">
          <Alerta tipo="error">Error al cargar los datos: {error}</Alerta>
        </div>
      )}

      {!cargando && !error && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Aliado</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Programa</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">F. Inicio</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">F. Fin</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Docente</th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-700 w-32">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {alianzas.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-12 text-gray-500">No hay alianzas registradas.</td>
                  </tr>
                ) : (
                  alianzas.map((item) => (
                    <tr key={`${item.aliado}-${item.programa}`} className="border-b border-gray-100 hover:bg-usb-50/40">
                      <td className="px-4 py-3 text-gray-900 font-medium">{getNombreAliado(item.aliado)}</td>
                      <td className="px-4 py-3 text-gray-600">{getNombrePrograma(item.programa)}</td>
                      <td className="px-4 py-3 text-gray-600">{formatFecha(item.fechaInicio)}</td>
                      <td className="px-4 py-3 text-gray-600">{formatFecha(item.fechaFin)}</td>
                      <td className="px-4 py-3 text-gray-600">{getNombreDocente(item.docente)}</td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end">
                          <button
                            onClick={() => handleEliminar(item.aliado, item.programa)}
                            className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                            title="Quitar alianza"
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

      <Modal abierto={modalAbierto} onCerrar={() => setModalAbierto(false)} titulo="Registrar Nueva Alianza">
        <form onSubmit={handleSubmit} className="space-y-4">
          {errorServidor && <Alerta tipo="error" onCerrar={() => setErrorServidor(null)}>{errorServidor}</Alerta>}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Aliado (Empresa/Entidad)</label>
            <select
              name="aliado"
              value={form.aliado}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:border-usb-500 focus:ring-usb-200"
              required
            >
              <option value="">Selecciona un aliado...</option>
              {aliados.map(a => (
                <option key={a.nit} value={a.nit}>{a.razonSocial}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Programa Académico</label>
            <select
              name="programa"
              value={form.programa}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:border-usb-500 focus:ring-usb-200"
              required
            >
              <option value="">Selecciona un programa...</option>
              {programas.map(p => (
                <option key={p.id} value={p.id}>{p.nombre}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Fecha de Inicio"
              name="fechaInicio"
              type="date"
              value={form.fechaInicio}
              onChange={handleChange}
              required
            />
            <Input
              label="Fecha de Fin (Opcional)"
              name="fechaFin"
              type="date"
              value={form.fechaFin}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Docente Responsable (Opcional)</label>
            <select
              name="docente"
              value={form.docente}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:border-usb-500 focus:ring-usb-200"
            >
              <option value="">Ninguno</option>
              {docentes.map(d => (
                <option key={d.id} value={d.id}>{d.nombres} {d.apellidos}</option>
              ))}
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <Boton variant="secondary" onClick={() => setModalAbierto(false)}>Cancelar</Boton>
            <Boton type="submit" variant="primary" disabled={guardando}>
              {guardando ? 'Guardando...' : 'Guardar Alianza'}
            </Boton>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ListaAlianzas;