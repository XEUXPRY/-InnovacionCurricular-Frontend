import { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import { universidadesService } from '../../../services/universidades';
import Input from '../../../components/ui/Input';
import Boton from '../../../components/ui/Boton';
import Alerta from '../../../components/ui/Alerta';

const FormUniversidad = ({ universidad, onGuardar, onCancelar }) => {
  const [form, setForm] = useState({
    nombre: '',
    tipo: '',
    ciudad: '',
  });
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);

  const esEdicion = Boolean(universidad);

  useEffect(() => {
    if (universidad) {
      setForm({
        nombre: universidad.nombre || '',
        tipo: universidad.tipo || '',
        ciudad: universidad.ciudad || '',
      });
    }
  }, [universidad]);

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
    } else if (form.nombre.length > 60) {
      nuevosErrores.nombre = 'Máximo 60 caracteres';
    }
    if (!form.tipo.trim()) {
      nuevosErrores.tipo = 'El tipo es obligatorio';
    } else if (form.tipo.length > 45) {
      nuevosErrores.tipo = 'Máximo 45 caracteres';
    }
    if (!form.ciudad.trim()) {
      nuevosErrores.ciudad = 'La ciudad es obligatoria';
    } else if (form.ciudad.length > 45) {
      nuevosErrores.ciudad = 'Máximo 45 caracteres';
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
        await universidadesService.actualizar(universidad.id, form);
      } else {
        await universidadesService.crear(form);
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
        placeholder="Ej: Universidad de San Buenaventura - Bogotá"
        error={errores.nombre}
        ayuda="Máximo 60 caracteres"
        required
        disabled={guardando}
      />

      <Input
        label="Tipo"
        name="tipo"
        value={form.tipo}
        onChange={handleChange}
        placeholder="Ej: Seccional, Extensión"
        error={errores.tipo}
        ayuda="Máximo 45 caracteres"
        required
        disabled={guardando}
      />

      <Input
        label="Ciudad"
        name="ciudad"
        value={form.ciudad}
        onChange={handleChange}
        placeholder="Ej: Bogotá"
        error={errores.ciudad}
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

export default FormUniversidad;