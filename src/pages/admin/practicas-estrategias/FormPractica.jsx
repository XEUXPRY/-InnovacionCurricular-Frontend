import { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import { practicasEstrategiasService } from '../../../services/practicasEstrategias';
import Input from '../../../components/ui/Input';
import Boton from '../../../components/ui/Boton';
import Alerta from '../../../components/ui/Alerta';

const FormPractica = ({ practica, onGuardar, onCancelar }) => {
  const [form, setForm] = useState({
    tipo: '',
    nombre: '',
    descripcion: '',
  });
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);

  const esEdicion = Boolean(practica);

  useEffect(() => {
    if (practica) {
      setForm({
        tipo: practica.tipo || '',
        nombre: practica.nombre || '',
        descripcion: practica.descripcion || '',
      });
    }
  }, [practica]);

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
        await practicasEstrategiasService.actualizar(practica.id, form);
      } else {
        await practicasEstrategiasService.crear(form);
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
        placeholder="Ej: Pedagógica, Empresarial, Investigativa"
        error={errores.tipo}
        ayuda="Máximo 45 caracteres"
        required
        disabled={guardando}
      />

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
        placeholder="Descripción breve de la práctica"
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

export default FormPractica;