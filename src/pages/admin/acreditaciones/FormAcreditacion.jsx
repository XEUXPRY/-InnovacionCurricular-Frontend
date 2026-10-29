import { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import { acreditacionesService } from '../../../services/acreditaciones';
import { programasService } from '../../../services/programas';
import Input from '../../../components/ui/Input';
import Boton from '../../../components/ui/Boton';
import Alerta from '../../../components/ui/Alerta';

const FormAcreditacion = ({ acreditacion, onGuardar, onCancelar }) => {
  const [form, setForm] = useState({
    resolucion: '',
    tipo: '',
    calificacion: '',
    fechaInicio: '',
    fechaFin: '',
    programa: '',
  });
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);
  const [opcionesPrograma, setOpcionesPrograma] = useState([]);

  const esEdicion = Boolean(acreditacion);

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
    if (acreditacion) {
      setForm({
        resolucion: acreditacion.resolucion?.toString() || '',
        tipo: acreditacion.tipo || '',
        calificacion: acreditacion.calificacion || '',
        fechaInicio: acreditacion.fechaInicio
          ? String(acreditacion.fechaInicio).slice(0, 10)
          : '',
        fechaFin: acreditacion.fechaFin
          ? String(acreditacion.fechaFin).slice(0, 10)
          : '',
        programa:
          acreditacion.programa !== undefined && acreditacion.programa !== null
            ? acreditacion.programa.toString()
            : '',
      });
    }
  }, [acreditacion]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errores[name]) {
      setErrores((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validar = () => {
    const nuevosErrores = {};

    // Resolucion: obligatoria solo al crear (PK manual)
    if (!esEdicion) {
      if (!form.resolucion.trim()) {
        nuevosErrores.resolucion = 'La resolución es obligatoria';
      } else if (!/^\d+$/.test(form.resolucion)) {
        nuevosErrores.resolucion = 'La resolución debe ser solo números';
      }
    }

    if (!form.tipo.trim()) {
      nuevosErrores.tipo = 'El tipo es obligatorio';
    } else if (form.tipo.length > 60) {
      nuevosErrores.tipo = 'Máximo 60 caracteres';
    }

    if (!form.calificacion.trim()) {
      nuevosErrores.calificacion = 'La calificación es obligatoria';
    } else if (form.calificacion.length > 60) {
      nuevosErrores.calificacion = 'Máximo 60 caracteres';
    }

    if (!form.fechaInicio) {
      nuevosErrores.fechaInicio = 'La fecha de inicio es obligatoria';
    }

    if (!form.fechaFin) {
      nuevosErrores.fechaFin = 'La fecha de fin es obligatoria';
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
        tipo: form.tipo.trim(),
        calificacion: form.calificacion.trim(),
        fechaInicio: form.fechaInicio,
        fechaFin: form.fechaFin,
        programa: Number(form.programa),
      };

      // En creación la resolución va en el body; en edición NO (va en la URL)
      if (!esEdicion) {
        datos.resolucion = Number(form.resolucion);
      }

      if (esEdicion) {
        await acreditacionesService.actualizar(acreditacion.resolucion, datos);
      } else {
        await acreditacionesService.crear(datos);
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
        label="Resolución"
        name="resolucion"
        type="number"
        value={form.resolucion}
        onChange={handleChange}
        placeholder="Ej: 12345"
        error={errores.resolucion}
        ayuda={
          esEdicion
            ? 'No se puede modificar (llave primaria)'
            : 'Número de resolución de la acreditación'
        }
        required={!esEdicion}
        disabled={guardando || esEdicion}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Tipo"
          name="tipo"
          value={form.tipo}
          onChange={handleChange}
          placeholder="Ej: Nacional"
          error={errores.tipo}
          ayuda="Máximo 60 caracteres"
          required
          disabled={guardando}
        />

        <Input
          label="Calificación"
          name="calificacion"
          value={form.calificacion}
          onChange={handleChange}
          placeholder="Ej: Acreditada de alta calidad"
          error={errores.calificacion}
          ayuda="Máximo 60 caracteres"
          required
          disabled={guardando}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Fecha de inicio"
          name="fechaInicio"
          type="date"
          value={form.fechaInicio}
          onChange={handleChange}
          error={errores.fechaInicio}
          required
          disabled={guardando}
        />

        <Input
          label="Fecha de fin"
          name="fechaFin"
          type="date"
          value={form.fechaFin}
          onChange={handleChange}
          error={errores.fechaFin}
          required
          disabled={guardando}
        />
      </div>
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

export default FormAcreditacion;


