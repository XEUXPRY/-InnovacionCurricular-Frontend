import { useState } from 'react';
import { Plus, Edit, Trash2, RefreshCw } from 'lucide-react';
import { useDocentes } from '../../../hooks/useDocentes';
import { docentesService } from '../../../services/Docentes';
import { Boton, Modal, Alerta, Input } from '../../../components/ui';

const ListaDocentes = () => {
  const { docentes, cargando, error, recargar } = useDocentes();
  
  const [modalAbierto, setModalAbierto] = useState(false);
  const [docenteEditar, setDocenteEditar] = useState(null); // null = crear, objeto = editar
  const [form, setForm] = useState({ documento: '', nombres: '', apellidos: '', correo: '' });
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);
  const [mensaje, setMensaje] = useState(null);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [docenteEliminar, setDocenteEliminar] = useState(null);

  const abrirCrear = () => {
    setDocenteEditar(null);
    setForm({ documento: '', nombres: '', apellidos: '', correo: '' });
    setModalAbierto(true);
  };

  const abrirEditar = (docente) => {
    setDocenteEditar(docente);
    setForm({
      documento: docente.documento || '',
      nombres: docente.nombres || '',
      apellidos: docente.apellidos || '',
      correo: docente.correo || ''
    });
    setModalAbierto(true);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrorServidor(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.documento || !form.nombres || !form.apellidos) {
      setErrorServidor('Documento, nombres y apellidos son obligatorios');
      return;
    }

    setGuardando(true);
    setErrorServidor(null);
    try {
      // Mandamos el correo como null si está vacío
      const payload = {
        ...form,
        correo: form.correo.trim() === '' ? null : form.correo
      };

      if (docenteEditar) {
        await docentesService.actualizar(docenteEditar.id, payload);
        setMensaje({ tipo: 'success', texto: 'Docente actualizado correctamente' });
      } else {
        await docentesService.crear(payload);
        setMensaje({ tipo: 'success', texto: 'Docente creado correctamente' });
      }
      setModalAbierto(false);
      recargar();
    } catch (err) {
      setErrorServidor(err.response?.data?.message || 'Error al guardar. Verifica los datos.');
    } finally {
      setGuardando(false);
    }
  };

  const confirmarEliminar = async () => {
    try {
      await docentesService.eliminar(docenteEliminar.id);
      setMensaje({ tipo: 'success', texto: 'Docente eliminado correctamente' });
      setModalEliminar(false);
      setDocenteEliminar(null);
      recargar();
    } catch (err) {
      setMensaje({ tipo: 'error', texto: 'Error al eliminar el docente' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Docentes</h1>
          <p className="text-sm text-gray-500 mt-1">Gestión de la planta docente de la institución</p>
        </div>
        <div className="flex gap-2">
          <Boton variant="outline" icono={RefreshCw} onClick={recargar}>Refrescar</Boton>
          <Boton variant="primary" icono={Plus} onClick={abrirCrear}>Nuevo Docente</Boton>
        </div>
      </div>

      {mensaje && (
        <div className="mb-4">
          <Alerta tipo={mensaje.tipo} onCerrar={() => setMensaje(null)}>{mensaje.texto}</Alerta>
        </div>
      )}

      {cargando && <div className="text-center py-16 text-gray-500">Cargando docentes...</div>}
      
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
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Documento</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Nombres</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Apellidos</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Correo</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-700 w-32">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {docentes.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-12 text-gray-500">No hay docentes registrados.</td>
                </tr>
              ) : (
                docentes.map((docente) => (
                  <tr key={docente.id} className="border-b border-gray-100 hover:bg-usb-50/40">
                    <td className="px-4 py-3 text-gray-900 font-medium">{docente.documento}</td>
                    <td className="px-4 py-3 text-gray-600">{docente.nombres}</td>
                    <td className="px-4 py-3 text-gray-600">{docente.apellidos}</td>
                    <td className="px-4 py-3 text-gray-600">{docente.correo || '-'}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => abrirEditar(docente)}
                          className="p-2 rounded-lg text-usb-600 hover:bg-usb-100 transition-colors"
                          title="Editar"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => { setDocenteEliminar(docente); setModalEliminar(true); }}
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
      )}

      {/* Modal Crear/Editar */}
      <Modal 
        abierto={modalAbierto} 
        onCerrar={() => setModalAbierto(false)} 
        titulo={docenteEditar ? "Editar Docente" : "Nuevo Docente"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {errorServidor && <Alerta tipo="error" onCerrar={() => setErrorServidor(null)}>{errorServidor}</Alerta>}
          
          <Input
            label="Documento de Identidad"
            name="documento"
            value={form.documento}
            onChange={handleChange}
            placeholder="Ej: 12345678"
            required
          />

          <Input
            label="Nombres"
            name="nombres"
            value={form.nombres}
            onChange={handleChange}
            placeholder="Ej: Juan Carlos"
            required
          />

          <Input
            label="Apellidos"
            name="apellidos"
            value={form.apellidos}
            onChange={handleChange}
            placeholder="Ej: Pérez Gómez"
            required
          />

          <Input
            label="Correo Electrónico (Opcional)"
            name="correo"
            type="email"
            value={form.correo}
            onChange={handleChange}
            placeholder="Ej: juan.perez@usb.edu.co"
          />

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <Boton variant="secondary" onClick={() => setModalAbierto(false)}>Cancelar</Boton>
            <Boton type="submit" variant="primary" disabled={guardando}>
              {guardando ? 'Guardando...' : 'Guardar'}
            </Boton>
          </div>
        </form>
      </Modal>

      {/* Modal Eliminar */}
      <Modal abierto={modalEliminar} onCerrar={() => setModalEliminar(false)} titulo="Confirmar eliminación" tamaño="sm">
        <p className="text-gray-700 mb-6">
          ¿Estás seguro que deseas eliminar al docente <strong>{docenteEliminar?.nombres} {docenteEliminar?.apellidos}</strong>?
        </p>
        <div className="flex justify-end gap-3">
          <Boton variant="secondary" onClick={() => setModalEliminar(false)}>Cancelar</Boton>
          <Boton variant="danger" icono={Trash2} onClick={confirmarEliminar}>Eliminar</Boton>
        </div>
      </Modal>
    </div>
  );
};

export default ListaDocentes;