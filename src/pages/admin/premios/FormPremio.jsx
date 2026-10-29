import { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import { premiosService } from '../../../services/premios';
import { programasService } from '../../../services/programas';
import Input from '../../../components/ui/Input';
import Textarea from '../../../components/ui/Textarea';
import Boton from '../../../components/ui/Boton';
import Alerta from '../../../components/ui/Alerta';

const FormPremio = ({ premio, onGuardar, onCancelar }) => {
  const [form, setForm] = useState({
    nombre: '',
    descripcion: '',
    fecha: '',
    entidadOtorgante: '',
    pais: '',
    programa: '',
  });
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);
  const [opcionesPrograma, setOpcionesPrograma] = useState([]);

  const esEdicion = Boolean(premio);

  useEffect(() => {
    const cargarProgramas = async () => {
      try {
        const data = await programasService.obtenerTodos();
        setOpcionesPrograma(data);
      } catch {
        setOpcionesPrograma([]);
      }
    };
    cargarProgramas();
  }, []);

  useEffect(() => {
    if (premio) {
      setForm({
        nombre: premio.nombre || '',
        descripcion: premio.descripcion || '',
        fecha: premio.fecha ? String(premio.fecha).slice(0, 10) : '',
        entidadOtorgante: premio.entidadOtorgante || '',
        pais: premio.pais || '',
        programa:
          premio.programa !== undefined && premio.programa !== null
            ? premio.programa.toString()
            : '',
      });
    }
  }, [premio]);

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

    if (!form.descripcion.trim()) {
      nuevosErrores.descripcion = 'La descripción es obligatoria';
    } else if (form.descripcion.length > 500) {
      nuevosErrores.descripcion = 'Máximo 500 caracteres';
    }

    if (!form.fecha) {
      nuevosErrores.fecha = 'La fecha es obligatoria';
    }

    if (!form.entidadOtorgante.trim()) {
      nuevosErrores.entidadOtorgante = 'La entidad otorgante es obligatoria';
    } else if (form.entidadOtorgante.length > 100) {
      nuevosErrores.entidadOtorgante = 'Máximo 100 caracteres';
    }

    if (!form.pais.trim()) {
      nuevosErrores.pais = 'El país es obligatorio';
    } else if (form.pais.length > 60) {
      nuevosErrores.pais = 'Máximo 60 caracteres';
    }

    if (!form.programa) {
      nuevosErrores.programa = 'Debes seleccionar un programa';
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
        descripcion: form.descripcion.trim(),
        fecha: form.fecha,
        entidadOtorgante: form.entidadOtorgante.trim(),
        pais: form.pais.trim(),
        programa: Number(form.programa),
      };

      if (esEdicion) {
        await premiosService.actualizar(premio.id, datos);
      } else {
        await premiosService.crear(datos);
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
        placeholder="Ej: Premio Nacional de Innovación Educativa"
        error={errores.nombre}
        ayuda="Máximo 100 caracteres"
        required
        disabled={guardando}
      />

      <Textarea
        label="Descripción"
        name="descripcion"
        value={form.descripcion}
        onChange={handleChange}
        filas={4}
        placeholder="Ej: Reconocimiento por trayectoria en innovación curricular..."
        error={errores.descripcion}
        ayuda="Máximo 500 caracteres"
        required
        disabled={guardando}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Fecha"
          name="fecha"
          type="date"
          value={form.fecha}
          onChange={handleChange}
          error={errores.fecha}
          required
          disabled={guardando}
        />

        <Input
          label="Entidad otorgante"
          name="entidadOtorgante"
          value={form.entidadOtorgante}
          onChange={handleChange}
          placeholder="Ej: Ministerio de Educación"
          error={errores.entidadOtorgante}
          ayuda="Máximo 100 caracteres"
          required
          disabled={guardando}
        />
      </div>

      <Input
        label="País"
        name="pais"
        value={form.pais}
        onChange={handleChange}
        placeholder="Ej: Colombia"
        error={errores.pais}
        ayuda="Máximo 60 caracteres"
        required
        disabled={guardando}
      />

      <div className="w-full">
        <label
          htmlFor="programa"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          Programa académico
          <span className="text-red-500 ml-1">*</span>
        </label>
        <select
          id="programa"
          name="programa"
          value={form.programa}
          onChange={handleChange}
          disabled={guardando}
          className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 transition-colors disabled:bg-gray-50 disabled:cursor-not-allowed ${
            errores.programa
              ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
              : 'border-gray-300 focus:border-usb-500 focus:ring-usb-200'
          }`}
        >
          <option value="">Selecciona un programa...</option>
          {opcionesPrograma.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nombre}
            </option>
          ))}
        </select>
        {errores.programa && (
          <p className="text-xs text-red-500 mt-1">{errores.programa}</p>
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

export default FormPremio;
