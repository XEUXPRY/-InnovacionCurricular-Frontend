import { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import { aspectosNormativosService } from '../../../services/aspectosNormativos';
import Input from '../../../components/ui/Input';
import Boton from '../../../components/ui/Boton';
import Alerta from '../../../components/ui/Alerta';

const FormAspecto = ({ aspecto, onGuardar, onCancelar }) => {
  const [form, setForm] = useState({
    tipo: '',
    descripcion: '',
    fuente: '',
  });
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);

  const esEdicion = Boolean(aspecto);

  useEffect(() => {
    if (aspecto) {
      setForm({
        tipo: aspecto.tipo || '',
        descripcion: aspecto.descripcion || '',
        fuente: aspecto.fuente || '',
      });
    }
  }, [aspecto]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errores[name]) {
      setErrores((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validar = () => {
    const nuevosErrores = {};
    if (!form.tipo.trim()) {
      nuevosErrores.tipo = 'El tipo es obligatorio';
    } else if (form.tipo.length > 45) {
      nuevosErrores.tipo = 'Máximo 45 caracteres';
    }
    if (!form.descripcion.trim()) {
      nuevosErrores.descripcion = 'La descripción es obligatoria';
    } else if (form.descripcion.length > 45) {
      nuevosErrores.descripcion = 'Máximo 45 caracteres';
    }
    if (!form.fuente.trim()) {
      nuevosErrores.fuente = 'La fuente es obligatoria';
    } else if (form.fuente.length > 45) {
      nuevosErrores.fuente = 'Máximo 45 caracteres';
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
        await aspectosNormativosService.actualizar(aspecto.id, form);
      } else {
        await aspectosNormativosService.crear(form);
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
        label="Tipo"
        name="tipo"
        value={form.tipo}
        onChange={handleChange}
        placeholder="Ej: Ley, Decreto, Resolución"
        error={errores.tipo}
        ayuda="Máximo 45 caracteres"
        required
        disabled={guardando}
      />

      <Input
        label="Descripción"
        name="descripcion"
        value={form.descripcion}
        onChange={handleChange}
        placeholder="Ej: Ley 30 de 1992"
        error={errores.descripcion}
        ayuda="Máximo 45 caracteres"
        required
        disabled={guardando}
      />

      <Input
        label="Fuente"
        name="fuente"
        value={form.fuente}
        onChange={handleChange}
        placeholder="Ej: Ministerio de Educación Nacional"
        error={errores.fuente}
        ayuda="Máximo 45 caracteres"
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

export default FormAspecto;