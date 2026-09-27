import { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import { areasConocimientoService } from '../../../services/areasConocimiento';
import Input from '../../../components/ui/Input';
import Boton from '../../../components/ui/Boton';
import Alerta from '../../../components/ui/Alerta';

const FormArea = ({ area, onGuardar, onCancelar }) => {
  const [form, setForm] = useState({
    granArea: '',
    area: '',
    disciplina: '',
  });
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);

  const esEdicion = Boolean(area);

  useEffect(() => {
    if (area) {
      setForm({
        granArea: area.granArea || '',
        area: area.area || '',
        disciplina: area.disciplina || '',
      });
    }
  }, [area]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errores[name]) {
      setErrores((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validar = () => {
    const nuevosErrores = {};
    if (!form.granArea.trim()) {
      nuevosErrores.granArea = 'La gran área es obligatoria';
    } else if (form.granArea.length > 60) {
      nuevosErrores.granArea = 'Máximo 60 caracteres';
    }
    if (!form.area.trim()) {
      nuevosErrores.area = 'El área es obligatoria';
    } else if (form.area.length > 60) {
      nuevosErrores.area = 'Máximo 60 caracteres';
    }
    if (!form.disciplina.trim()) {
      nuevosErrores.disciplina = 'La disciplina es obligatoria';
    } else if (form.disciplina.length > 60) {
      nuevosErrores.disciplina = 'Máximo 60 caracteres';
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
        await areasConocimientoService.actualizar(area.id, form);
      } else {
        await areasConocimientoService.crear(form);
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
        label="Gran Área"
        name="granArea"
        value={form.granArea}
        onChange={handleChange}
        placeholder="Ej: Ciencias Naturales"
        error={errores.granArea}
        ayuda="Máximo 60 caracteres"
        required
        disabled={guardando}
      />

      <Input
        label="Área"
        name="area"
        value={form.area}
        onChange={handleChange}
        placeholder="Ej: Matemáticas"
        error={errores.area}
        ayuda="Máximo 60 caracteres"
        required
        disabled={guardando}
      />

      <Input
        label="Disciplina"
        name="disciplina"
        value={form.disciplina}
        onChange={handleChange}
        placeholder="Ej: Matemáticas puras"
        error={errores.disciplina}
        ayuda="Máximo 60 caracteres"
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

export default FormArea;