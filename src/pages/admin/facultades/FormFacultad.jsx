import { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import { facultadesService } from '../../../services/facultades';
import { universidadesService } from '../../../services/universidades';
import Input from '../../../components/ui/Input';
import Boton from '../../../components/ui/Boton';
import Alerta from '../../../components/ui/Alerta';

const FormFacultad = ({ facultad, onGuardar, onCancelar }) => {
  const [form, setForm] = useState({
    nombre: '',
    tipo: '',
    fechaFun: '',
    universidad: '',
  });
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);
  const [opcionesUniversidad, setOpcionesUniversidad] = useState([]);

  const esEdicion = Boolean(facultad);

  useEffect(() => {
    const cargarUniversidades = async () => {
      try {
        const data = await universidadesService.obtenerTodos();
        setOpcionesUniversidad(data);
      } catch {
        setOpcionesUniversidad([]);
      }
    };
    cargarUniversidades();
  }, []);

  useEffect(() => {
    if (facultad) {
      setForm({
        nombre: facultad.nombre || '',
        tipo: facultad.tipo || '',
        fechaFun: facultad.fechaFun ? String(facultad.fechaFun).slice(0, 10) : '',
        universidad:
          facultad.universidad !== undefined && facultad.universidad !== null
            ? facultad.universidad.toString()
            : '',
      });
    }
  }, [facultad]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errores[name]) {
      setErrores((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validar = () => {
    const nuevosErrores = {};

    if (!form.nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es obligatorio';
    } else if (form.nombre.length > 100) {
      nuevosErrores.nombre = 'Máximo 100 caracteres';
    }

    if (!form.tipo.trim()) {
      nuevosErrores.tipo = 'El tipo es obligatorio';
    } else if (form.tipo.length > 60) {
      nuevosErrores.tipo = 'Máximo 60 caracteres';
    }

    if (!form.fechaFun) {
      nuevosErrores.fechaFun = 'La fecha de fundación es obligatoria';
    }

    if (!form.universidad) {
      nuevosErrores.universidad = 'Debes seleccionar una universidad';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorServidor(null);

    if (!validar()) return;

    setGuardando(true);
    try {
      const datos = {
        nombre: form.nombre.trim(),
        tipo: form.tipo.trim(),
        fechaFun: form.fechaFun,
        universidad: Number(form.universidad),
      };

      if (esEdicion) {
        await facultadesService.actualizar(facultad.id, datos);
      } else {
        await facultadesService.crear(datos);
      }
      onGuardar();
    } catch (err) {
      setErrorServidor(
        err.response?.data?.message || 'Error al guardar. Intenta de nuevo.'
      );
    } finally {
      setGuardando(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errorServidor && (
        <Alerta tipo="error" onCerrar={() => setErrorServidor(null)}>
          {errorServidor}
        </Alerta>
      )}

      <Input
        label="Nombre"
        name="nombre"
        value={form.nombre}
        onChange={handleChange}
        placeholder="Ej: Facultad de Ingeniería"
        error={errores.nombre}
        ayuda="Máximo 100 caracteres"
        required
        disabled={guardando}
      />

      <Input
        label="Tipo"
        name="tipo"
        value={form.tipo}
        onChange={handleChange}
        placeholder="Ej: Facultad"
        error={errores.tipo}
        ayuda="Máximo 60 caracteres"
        required
        disabled={guardando}
      />

      <Input
        label="Fecha de fundación"
        name="fechaFun"
        type="date"
        value={form.fechaFun}
        onChange={handleChange}
        error={errores.fechaFun}
        required
        disabled={guardando}
      />

      <div className="w-full">
        <label
          htmlFor="universidad"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          Universidad
          <span className="text-red-500 ml-1">*</span>
        </label>
        <select
          id="universidad"
          name="universidad"
          value={form.universidad}
          onChange={handleChange}
          disabled={guardando}
          className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 transition-colors disabled:bg-gray-50 disabled:cursor-not-allowed ${
            errores.universidad
              ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
              : 'border-gray-300 focus:border-usb-500 focus:ring-usb-200'
          }`}
        >
          <option value="">Selecciona una universidad...</option>
          {opcionesUniversidad.map((u) => (
            <option key={u.id} value={u.id}>
              {u.nombre}
            </option>
          ))}
        </select>
        {errores.universidad && (
          <p className="text-xs text-red-500 mt-1">{errores.universidad}</p>
        )}
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
        <Boton
          variant="secondary"
          icono={X}
          onClick={onCancelar}
          disabled={guardando}
        >
          Cancelar
        </Boton>
        <Boton
          type="submit"
          variant="primary"
          icono={Save}
          disabled={guardando}
        >
          {guardando ? 'Guardando...' : esEdicion ? 'Actualizar' : 'Crear'}
        </Boton>
      </div>
    </form>
  );
};

export default FormFacultad;