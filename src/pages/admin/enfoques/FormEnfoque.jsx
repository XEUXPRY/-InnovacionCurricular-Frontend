import { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import { enfoquesService } from '../../../services/enfoques';
import Input from '../../../components/ui/Input';
import Boton from '../../../components/ui/Boton';
import Alerta from '../../../components/ui/Alerta';

const FormEnfoque = ({ enfoque, onGuardar, onCancelar }) => {
  const [form, setForm] = useState({
    nombre: '',
    descripcion: '',
  });
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);

  const esEdicion = Boolean(enfoque);

  useEffect(() => {
    if (enfoque) {
      setForm({
        nombre: enfoque.nombre || '',
        descripcion: enfoque.descripcion || '',
      });
    }
  }, [enfoque]);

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
    } else if (form.descripcion.length > 45) {
      nuevosErrores.descripcion = 'Máximo 45 caracteres';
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
        await enfoquesService.actualizar(enfoque.id, form);
      } else {
        await enfoquesService.crear(form);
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
        placeholder="Ej: Aprendizaje basado en proyectos"
        error={errores.nombre}
        ayuda="Máximo 45 caracteres"
        required
        disabled={guardando}
      />

      <Input
        label="Descripción"
        name="descripcion"
        value={form.descripcion}
        onChange={handleChange}
        placeholder="Descripción breve del enfoque"
        error={errores.descripcion}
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

export default FormEnfoque;