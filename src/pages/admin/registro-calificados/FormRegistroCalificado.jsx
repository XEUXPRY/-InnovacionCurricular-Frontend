import { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import { registroCalificadosService } from '../../../services/registroCalificados';
import { programasService } from '../../../services/programas';
import Input from '../../../components/ui/Input';
import Boton from '../../../components/ui/Boton';
import Alerta from '../../../components/ui/Alerta';

const FormRegistroCalificado = ({ registro, onGuardar, onCancelar }) => {
  const [form, setForm] = useState({
    codigo: '',
    cantCreditos: '',
    horaAcom: '',
    horaInd: '',
    metodologia: '',
    fechaInicio: '',
    fechaFin: '',
    duracionAnios: '',
    duracionSemestres: '',
    tipoTitulacion: '',
    programa: '',
  });
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);
  const [opcionesPrograma, setOpcionesPrograma] = useState([]);

  const esEdicion = Boolean(registro);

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
    if (registro) {
      setForm({
        codigo: registro.codigo?.toString() || '',
        cantCreditos: registro.cantCreditos?.toString() || '',
        horaAcom: registro.horaAcom?.toString() || '',
        horaInd: registro.horaInd?.toString() || '',
        metodologia: registro.metodologia || '',
        fechaInicio: registro.fechaInicio ? String(registro.fechaInicio).slice(0, 10) : '',
        fechaFin: registro.fechaFin ? String(registro.fechaFin).slice(0, 10) : '',
        duracionAnios: registro.duracionAnios?.toString() || '',
        duracionSemestres: registro.duracionSemestres?.toString() || '',
        tipoTitulacion: registro.tipoTitulacion || '',
        programa:
          registro.programa !== undefined && registro.programa !== null
            ? registro.programa.toString()
            : '',
      });
    }
  }, [registro]);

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
      nuevosErrores[campo] = `${etiqueta} debe ser solo números`;
    }
  };

  const validar = () => {
    const nuevosErrores = {};

    // Codigo: obligatorio solo al crear (PK manual)
    if (!esEdicion) {
      if (!form.codigo.trim()) {
        nuevosErrores.codigo = 'El código es obligatorio';
      } else if (!/^\d+$/.test(form.codigo)) {
        nuevosErrores.codigo = 'El código debe ser solo números';
      }
    }

    validarEntero(form.cantCreditos, 'cantCreditos', 'Cantidad de créditos', nuevosErrores);
    validarEntero(form.horaAcom, 'horaAcom', 'Horas académicas', nuevosErrores);
    validarEntero(form.horaInd, 'horaInd', 'Horas individuales', nuevosErrores);

    if (!form.metodologia.trim()) {
      nuevosErrores.metodologia = 'La metodología es obligatoria';
    } else if (form.metodologia.length > 100) {
      nuevosErrores.metodologia = 'Máximo 100 caracteres';
    }

    if (!form.fechaInicio) {
      nuevosErrores.fechaInicio = 'La fecha de inicio es obligatoria';
    }

    if (!form.fechaFin) {
      nuevosErrores.fechaFin = 'La fecha de fin es obligatoria';
    }

    validarEntero(form.duracionAnios, 'duracionAnios', 'Duración en años', nuevosErrores);
    validarEntero(form.duracionSemestres, 'duracionSemestres', 'Duración en semestres', nuevosErrores);

    if (!form.tipoTitulacion.trim()) {
      nuevosErrores.tipoTitulacion = 'El tipo de titulación es obligatorio';
    } else if (form.tipoTitulacion.length > 60) {
      nuevosErrores.tipoTitulacion = 'Máximo 60 caracteres';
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
        cantCreditos: Number(form.cantCreditos),
        horaAcom: Number(form.horaAcom),
        horaInd: Number(form.horaInd),
        metodologia: form.metodologia.trim(),
        fechaInicio: form.fechaInicio,
        fechaFin: form.fechaFin,
        duracionAnios: Number(form.duracionAnios),
        duracionSemestres: Number(form.duracionSemestres),
        tipoTitulacion: form.tipoTitulacion.trim(),
        programa: Number(form.programa),
      };

      // En creación el código va en el body; en edición NO (va en la URL)
      if (!esEdicion) {
        datos.codigo = Number(form.codigo);
      }

      if (esEdicion) {
        await registroCalificadosService.actualizar(registro.codigo, datos);
      } else {
        await registroCalificadosService.crear(datos);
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
        label="Código"
        name="codigo"
        type="number"
        value={form.codigo}
        onChange={handleChange}
        placeholder="Ej: 1001"
        error={errores.codigo}
        ayuda={
          esEdicion
            ? 'No se puede modificar (llave primaria)'
            : 'Código del registro calificado'
        }
        required={!esEdicion}
        disabled={guardando || esEdicion}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Input
          label="Créditos"
          name="cantCreditos"
          type="number"
          value={form.cantCreditos}
          onChange={handleChange}
          placeholder="Ej: 120"
          error={errores.cantCreditos}
          ayuda="Solo números enteros"
          required
          disabled={guardando}
        />

        <Input
          label="Horas académicas"
          name="horaAcom"
          type="number"
          value={form.horaAcom}
          onChange={handleChange}
          placeholder="Ej: 2400"
          error={errores.horaAcom}
          ayuda="Solo números enteros"
          required
          disabled={guardando}
        />

        <Input
          label="Horas individuales"
          name="horaInd"
          type="number"
          value={form.horaInd}
          onChange={handleChange}
          placeholder="Ej: 600"
          error={errores.horaInd}
          ayuda="Solo números enteros"
          required
          disabled={guardando}
        />
      </div>

      <Input
        label="Metodología"
        name="metodologia"
        value={form.metodologia}
        onChange={handleChange}
        placeholder="Ej: Presencial, semipresencial o virtual"
        error={errores.metodologia}
        ayuda="Máximo 100 caracteres"
        required
        disabled={guardando}
      />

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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Duración (años)"
          name="duracionAnios"
          type="number"
          value={form.duracionAnios}
          onChange={handleChange}
          placeholder="Ej: 4"
          error={errores.duracionAnios}
          ayuda="Solo números enteros"
          required
          disabled={guardando}
        />

        <Input
          label="Duración (semestres)"
          name="duracionSemestres"
          type="number"
          value={form.duracionSemestres}
          onChange={handleChange}
          placeholder="Ej: 8"
          error={errores.duracionSemestres}
          ayuda="Solo números enteros"
          required
          disabled={guardando}
        />
      </div>

      <Input
        label="Tipo de titulación"
        name="tipoTitulacion"
        value={form.tipoTitulacion}
        onChange={handleChange}
        placeholder="Ej: Título profesional"
        error={errores.tipoTitulacion}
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

export default FormRegistroCalificado;

