import { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import { activAcademicasService } from '../../../services/activAcademicas';
import { programasService } from '../../../services/programas';
import Input from '../../../components/ui/Input';
import Boton from '../../../components/ui/Boton';
import Alerta from '../../../components/ui/Alerta';

const FormActivAcademica = ({ entidad, onGuardar, onCancelar }) => {
  const [form, setForm] = useState({
    nombre: '',
    numCreditos: '',
    tipo: '',
    areaFormacion: '',
    hAcom: '',
    hIndep: '',
    idioma: '',
    espejo: false,
    entidadEspejo: '',
    paisEspejo: '',
    disenio: '',
  });
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);
  const [opcionesPrograma, setOpcionesPrograma] = useState([]);

  const esEdicion = Boolean(entidad);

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
    if (entidad) {
      setForm({
        nombre: entidad.nombre || '',
        numCreditos: entidad.numCreditos?.toString() || '',
        tipo: entidad.tipo || '',
        areaFormacion: entidad.areaFormacion || '',
        hAcom: entidad.hAcom?.toString() || '',
        hIndep: entidad.hIndep?.toString() || '',
        idioma: entidad.idioma || '',
        espejo: Boolean(entidad.espejo),
        entidadEspejo: entidad.entidadEspejo || '',
        paisEspejo: entidad.paisEspejo || '',
        disenio:
          entidad.disenio !== undefined && entidad.disenio !== null
            ? entidad.disenio.toString()
            : '',
      });
    }
  }, [entidad]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    setForm((prev) => ({ ...prev, [name]: val }));
    if (errores[name]) {
      setErrores((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validarEntero = (valor, campo, etiqueta, nuevosErrores) => {
    if (!valor.trim()) {
      nuevosErrores[campo] = `${etiqueta} es obligatorio`;
    } else if (!/^\d+$/.test(valor)) {
      nuevosErrores[campo] = `${etiqueta} debe ser solo números`;
    }
  };

  const validar = () => {
    const nuevosErrores = {};

    if (!form.nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es obligatorio';
    } else if (form.nombre.length > 100) {
      nuevosErrores.nombre = 'Máximo 100 caracteres';
    }

    validarEntero(form.numCreditos, 'numCreditos', 'Número de créditos', nuevosErrores);

    if (!form.tipo.trim()) {
      nuevosErrores.tipo = 'El tipo es obligatorio';
    } else if (form.tipo.length > 60) {
      nuevosErrores.tipo = 'Máximo 60 caracteres';
    }

    if (!form.areaFormacion.trim()) {
      nuevosErrores.areaFormacion = 'El área de formación es obligatoria';
    } else if (form.areaFormacion.length > 100) {
      nuevosErrores.areaFormacion = 'Máximo 100 caracteres';
    }

    validarEntero(form.hAcom, 'hAcom', 'Horas académicas', nuevosErrores);
    validarEntero(form.hIndep, 'hIndep', 'Horas independientes', nuevosErrores);

    if (!form.idioma.trim()) {
      nuevosErrores.idioma = 'El idioma es obligatorio';
    } else if (form.idioma.length > 60) {
      nuevosErrores.idioma = 'Máximo 60 caracteres';
    }

    if (!form.entidadEspejo.trim()) {
      nuevosErrores.entidadEspejo = 'La entidad espejo es obligatoria';
    } else if (form.entidadEspejo.length > 100) {
      nuevosErrores.entidadEspejo = 'Máximo 100 caracteres';
    }

    if (!form.paisEspejo.trim()) {
      nuevosErrores.paisEspejo = 'El país espejo es obligatorio';
    } else if (form.paisEspejo.length > 60) {
      nuevosErrores.paisEspejo = 'Máximo 60 caracteres';
    }

    if (form.disenio && !/^\d+$/.test(form.disenio)) {
      nuevosErrores.disenio = 'El diseño debe ser un número entero';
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
        numCreditos: Number(form.numCreditos),
        tipo: form.tipo.trim(),
        areaFormacion: form.areaFormacion.trim(),
        hAcom: Number(form.hAcom),
        hIndep: Number(form.hIndep),
        idioma: form.idioma.trim(),
        espejo: form.espejo ? 1 : 0,
        entidadEspejo: form.entidadEspejo.trim(),
        paisEspejo: form.paisEspejo.trim(),
        disenio: form.disenio ? Number(form.disenio) : null,
      };

      if (esEdicion) {
        await activAcademicasService.actualizar(entidad.id, datos);
      } else {
        await activAcademicasService.crear(datos);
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
        placeholder="Ej: Taller de Innovación Curricular"
        error={errores.nombre}
        ayuda="Máximo 100 caracteres"
        required
        disabled={guardando}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Input
          label="Número de créditos"
          name="numCreditos"
          type="number"
          value={form.numCreditos}
          onChange={handleChange}
          placeholder="Ej: 120"
          error={errores.numCreditos}
          ayuda="Solo números enteros"
          required
          disabled={guardando}
        />

        <Input
          label="Horas académicas"
          name="hAcom"
          type="number"
          value={form.hAcom}
          onChange={handleChange}
          placeholder="Ej: 2400"
          error={errores.hAcom}
          ayuda="Solo números enteros"
          required
          disabled={guardando}
        />

        <Input
          label="Horas independientes"
          name="hIndep"
          type="number"
          value={form.hIndep}
          onChange={handleChange}
          placeholder="Ej: 600"
          error={errores.hIndep}
          ayuda="Solo números enteros"
          required
          disabled={guardando}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Tipo"
          name="tipo"
          value={form.tipo}
          onChange={handleChange}
          placeholder="Ej: Curso"
          error={errores.tipo}
          ayuda="Máximo 60 caracteres"
          required
          disabled={guardando}
        />

        <Input
          label="Área de formación"
          name="areaFormacion"
          value={form.areaFormacion}
          onChange={handleChange}
          placeholder="Ej: Pedagogía"
          error={errores.areaFormacion}
          ayuda="Máximo 100 caracteres"
          required
          disabled={guardando}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Idioma"
          name="idioma"
          value={form.idioma}
          onChange={handleChange}
          placeholder="Ej: Español"
          error={errores.idioma}
          ayuda="Máximo 60 caracteres"
          required
          disabled={guardando}
        />

        <div className="flex items-end">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              name="espejo"
              checked={form.espejo}
              onChange={handleChange}
              disabled={guardando}
              className="w-4 h-4 rounded border-gray-300 text-usb-500 focus:ring-usb-500"
            />
            <span className="text-sm text-gray-700">Tiene espejo internacional</span>
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Entidad espejo"
          name="entidadEspejo"
          value={form.entidadEspejo}
          onChange={handleChange}
          placeholder="Ej: Universidad XYZ"
          error={errores.entidadEspejo}
          ayuda="Máximo 100 caracteres"
          required
          disabled={guardando}
        />

        <Input
          label="País espejo"
          name="paisEspejo"
          value={form.paisEspejo}
          onChange={handleChange}
          placeholder="Ej: Colombia"
          error={errores.paisEspejo}
          ayuda="Máximo 60 caracteres"
          required
          disabled={guardando}
        />
      </div>

      <div className="w-full">
        <label
          htmlFor="disenio"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          Programa (diseño curricular)
        </label>
        <select
          id="disenio"
          name="disenio"
          value={form.disenio}
          onChange={handleChange}
          disabled={guardando}
          className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 transition-colors disabled:bg-gray-50 disabled:cursor-not-allowed ${
            errores.disenio
              ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
              : 'border-gray-300 focus:border-usb-500 focus:ring-usb-200'
          }`}
        >
          <option value="">Selecciona un programa (opcional)...</option>
          {opcionesPrograma.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nombre}
            </option>
          ))}
        </select>
        {errores.disenio && (
          <p className="text-xs text-red-500 mt-1">{errores.disenio}</p>
        )}
        <p className="text-xs text-gray-500 mt-1">
          Opcional. Déjalo vacío si no aplica.
        </p>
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

export default FormActivAcademica;

