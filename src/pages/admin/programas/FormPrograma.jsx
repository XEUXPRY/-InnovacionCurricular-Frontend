import { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import { programasService } from '../../../services/programas';
import { facultadesService } from '../../../services/facultades';
import Input from '../../../components/ui/Input';
import Boton from '../../../components/ui/Boton';
import Alerta from '../../../components/ui/Alerta';

const HOY = new Date().toISOString().slice(0, 10);

const FormPrograma = ({ programa, onGuardar, onCancelar }) => {
  const [form, setForm] = useState({
    nombre: '',
    tipo: '',
    nivel: '',
    fechaCreacion: '',
    fechaCierre: '',
    numeroCohortes: '',
    cantGraduados: '',
    fechaActualizacion: HOY,
    ciudad: '',
    facultad: '',
  });
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);
  const [opcionesFacultad, setOpcionesFacultad] = useState([]);

  const esEdicion = Boolean(programa);

  useEffect(() => {
    const cargarFacultades = async () => {
      try {
        const data = await facultadesService.obtenerTodos();
        setOpcionesFacultad(data);
      } catch {
        setOpcionesFacultad([]);
      }
    };
    cargarFacultades();
  }, []);

  useEffect(() => {
    if (programa) {
      setForm({
        nombre: programa.nombre || '',
        tipo: programa.tipo || '',
        nivel: programa.nivel || '',
        fechaCreacion: programa.fechaCreacion
          ? String(programa.fechaCreacion).slice(0, 10)
          : '',
        fechaCierre: programa.fechaCierre
          ? String(programa.fechaCierre).slice(0, 10)
          : '',
        numeroCohortes:
          programa.numeroCohortes !== undefined && programa.numeroCohortes !== null
            ? programa.numeroCohortes.toString()
            : '',
        cantGraduados:
          programa.cantGraduados !== undefined && programa.cantGraduados !== null
            ? programa.cantGraduados.toString()
            : '',
        fechaActualizacion: programa.fechaActualizacion
          ? String(programa.fechaActualizacion).slice(0, 10)
          : '',
        ciudad: programa.ciudad || '',
        facultad:
          programa.facultad !== undefined && programa.facultad !== null
            ? programa.facultad.toString()
            : '',
      });
    }
  }, [programa]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errores[name]) {
      setErrores((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validarEntero = (valor, campo, etiqueta, nuevosErrores) => {
    if (!valor.trim()) {
      nuevosErrores[campo] = `${etiqueta} es obligatorio`;
    } else if (!/^\d+$/.test(valor)) {
      nuevosErrores[campo] = `${etiqueta} debe ser un número entero positivo`;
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

    if (!form.nivel.trim()) {
      nuevosErrores.nivel = 'El nivel es obligatorio';
    } else if (form.nivel.length > 60) {
      nuevosErrores.nivel = 'Máximo 60 caracteres';
    }

    if (!form.fechaCreacion) {
      nuevosErrores.fechaCreacion = 'La fecha de creación es obligatoria';
    }

    if (!form.fechaActualizacion) {
      nuevosErrores.fechaActualizacion = 'La fecha de actualización es obligatoria';
    }

    validarEntero(form.numeroCohortes, 'numeroCohortes', 'El número de cohortes', nuevosErrores);
    validarEntero(form.cantGraduados, 'cantGraduados', 'La cantidad de graduados', nuevosErrores);

    if (!form.ciudad.trim()) {
      nuevosErrores.ciudad = 'La ciudad es obligatoria';
    } else if (form.ciudad.length > 60) {
      nuevosErrores.ciudad = 'Máximo 60 caracteres';
    }

    if (!form.facultad) {
      nuevosErrores.facultad = 'Debes seleccionar una facultad';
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
        nivel: form.nivel.trim(),
        fechaCreacion: form.fechaCreacion,
        fechaCierre: form.fechaCierre || null,
        numeroCohortes: Number(form.numeroCohortes),
        cantGraduados: Number(form.cantGraduados),
        fechaActualizacion: form.fechaActualizacion,
        ciudad: form.ciudad.trim(),
        facultad: Number(form.facultad),
      };

      if (esEdicion) {
        await programasService.actualizar(programa.id, datos);
      } else {
        await programasService.crear(datos);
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
        placeholder="Ej: Ingeniería de Sistemas"
        error={errores.nombre}
        ayuda="Máximo 100 caracteres"
        required
        disabled={guardando}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Tipo"
          name="tipo"
          value={form.tipo}
          onChange={handleChange}
          placeholder="Ej: Tecnología"
          error={errores.tipo}
          ayuda="Máximo 60 caracteres"
          required
          disabled={guardando}
        />

        <Input
          label="Nivel"
          name="nivel"
          value={form.nivel}
          onChange={handleChange}
          placeholder="Ej: Pregrado"
          error={errores.nivel}
          ayuda="Máximo 60 caracteres"
          required
          disabled={guardando}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Fecha de creación"
          name="fechaCreacion"
          type="date"
          value={form.fechaCreacion}
          onChange={handleChange}
          error={errores.fechaCreacion}
          required
          disabled={guardando}
        />

        <Input
          label="Fecha de cierre"
          name="fechaCierre"
          type="date"
          value={form.fechaCierre}
          onChange={handleChange}
          error={errores.fechaCierre}
          ayuda="Opcional. Déjala vacía si el programa sigue activo"
          disabled={guardando}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Número de cohortes"
          name="numeroCohortes"
          type="number"
          value={form.numeroCohortes}
          onChange={handleChange}
          placeholder="Ej: 10"
          error={errores.numeroCohortes}
          ayuda="Solo números enteros"
          required
          disabled={guardando}
        />

        <Input
          label="Cantidad de graduados"
          name="cantGraduados"
          type="number"
          value={form.cantGraduados}
          onChange={handleChange}
          placeholder="Ej: 250"
          error={errores.cantGraduados}
          ayuda="Solo números enteros"
          required
          disabled={guardando}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Fecha de actualización"
          name="fechaActualizacion"
          type="date"
          value={form.fechaActualizacion}
          onChange={handleChange}
          error={errores.fechaActualizacion}
          required
          disabled={guardando}
        />

        <Input
          label="Ciudad"
          name="ciudad"
          value={form.ciudad}
          onChange={handleChange}
          placeholder="Ej: Cali"
          error={errores.ciudad}
          ayuda="Máximo 60 caracteres"
          required
          disabled={guardando}
        />
      </div>
      <div className="w-full">
        <label
          htmlFor="facultad"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          Facultad
          <span className="text-red-500 ml-1">*</span>
        </label>
        <select
          id="facultad"
          name="facultad"
          value={form.facultad}
          onChange={handleChange}
          disabled={guardando}
          className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 transition-colors disabled:bg-gray-50 disabled:cursor-not-allowed ${
            errores.facultad
              ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
              : 'border-gray-300 focus:border-usb-500 focus:ring-usb-200'
          }`}
        >
          <option value="">Selecciona una facultad...</option>
          {opcionesFacultad.map((f) => (
            <option key={f.id} value={f.id}>
              {f.nombre}
            </option>
          ))}
        </select>
        {errores.facultad && (
          <p className="text-xs text-red-500 mt-1">{errores.facultad}</p>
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

export default FormPrograma;


