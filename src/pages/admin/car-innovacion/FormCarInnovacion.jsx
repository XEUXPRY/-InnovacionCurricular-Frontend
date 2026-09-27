import { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import { carInnovacionesService } from '../../../services/carInnovaciones';
import Input from '../../../components/ui/Input';
import Textarea from '../../../components/ui/Textarea';
import Boton from '../../../components/ui/Boton';
import Alerta from '../../../components/ui/Alerta';

const FormCarInnovacion = ({ carInnovacion, onGuardar, onCancelar }) => {
  const [form, setForm] = useState({
    nombre: '',
    descripcion: '',
    tipo: '',
  });
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);

  const esEdicion = Boolean(carInnovacion);

  useEffect(() => {
    if (carInnovacion) {
      setForm({
        nombre: carInnovacion.nombre || '',
        descripcion: carInnovacion.descripcion || '',
        tipo: carInnovacion.tipo || '',
      });
    }
  }, [carInnovacion]);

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
    } else if (form.nombre.length > 45) {
      nuevosErrores.nombre = 'Máximo 45 caracteres';
    }
    if (!form.descripcion.trim()) {
      nuevosErrores.descripcion = 'La descripción es obligatoria';
    }
    if (!form.tipo.trim()) {
      nuevosErrores.tipo = 'El tipo es obligatorio';
    } else if (form.tipo.length > 45) {
      nuevosErrores.tipo = 'Máximo 45 caracteres';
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
      if (esEdicion) {
        await carInnovacionesService.actualizar(carInnovacion.id, form);
      } else {
        await carInnovacionesService.crear(form);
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
        placeholder="Ej: Flexibilidad curricular"
        error={errores.nombre}
        ayuda="Máximo 45 caracteres"
        required
        disabled={guardando}
      />

      <Input
        label="Tipo"
        name="tipo"
        value={form.tipo}
        onChange={handleChange}
        placeholder="Ej: Curricular, Pedagógica, Tecnológica"
        error={errores.tipo}
        ayuda="Máximo 45 caracteres"
        required
        disabled={guardando}
      />

      <Textarea
        label="Descripción"
        name="descripcion"
        value={form.descripcion}
        onChange={handleChange}
        placeholder="Describe la característica de innovación..."
        error={errores.descripcion}
        ayuda="Este campo admite texto largo"
        filas={5}
        required
        disabled={guardando}
      />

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

export default FormCarInnovacion;