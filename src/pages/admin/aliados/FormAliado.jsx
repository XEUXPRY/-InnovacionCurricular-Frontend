import { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import { aliadosService } from '../../../services/aliados';
import Input from '../../../components/ui/Input';
import Boton from '../../../components/ui/Boton';
import Alerta from '../../../components/ui/Alerta';

const FormAliado = ({ aliado, onGuardar, onCancelar }) => {
  const [form, setForm] = useState({
    nit: '',
    razonSocial: '',
    nombreContacto: '',
    correo: '',
    telefono: '',
    ciudad: '',
  });
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);

  const esEdicion = Boolean(aliado);

  useEffect(() => {
    if (aliado) {
      setForm({
        nit: aliado.nit?.toString() || '',
        razonSocial: aliado.razonSocial || '',
        nombreContacto: aliado.nombreContacto || '',
        correo: aliado.correo || '',
        telefono: aliado.telefono || '',
        ciudad: aliado.ciudad || '',
      });
    }
  }, [aliado]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errores[name]) {
      setErrores((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validar = () => {
    const nuevosErrores = {};

    // NIT: solo obligatorio al crear
    if (!esEdicion) {
      if (!form.nit.trim()) {
        nuevosErrores.nit = 'El NIT es obligatorio';
      } else if (!/^\d+$/.test(form.nit)) {
        nuevosErrores.nit = 'El NIT debe contener solo números';
      } else if (form.nit.length > 15) {
        nuevosErrores.nit = 'Máximo 15 dígitos';
      }
    }

    if (!form.razonSocial.trim()) {
      nuevosErrores.razonSocial = 'La razón social es obligatoria';
    } else if (form.razonSocial.length > 60) {
      nuevosErrores.razonSocial = 'Máximo 60 caracteres';
    }

    if (!form.nombreContacto.trim()) {
      nuevosErrores.nombreContacto = 'El nombre de contacto es obligatorio';
    } else if (form.nombreContacto.length > 60) {
      nuevosErrores.nombreContacto = 'Máximo 60 caracteres';
    }

    if (!form.correo.trim()) {
      nuevosErrores.correo = 'El correo es obligatorio';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo)) {
      nuevosErrores.correo = 'Correo inválido';
    } else if (form.correo.length > 70) {
      nuevosErrores.correo = 'Máximo 70 caracteres';
    }

    if (!form.telefono.trim()) {
      nuevosErrores.telefono = 'El teléfono es obligatorio';
    } else if (form.telefono.length > 45) {
      nuevosErrores.telefono = 'Máximo 45 caracteres';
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
        // En edición NO mandamos el nit (viene en la URL)
        const { nit, ...datos } = form;
        await aliadosService.actualizar(aliado.nit, datos);
      } else {
        // En creación, convertimos el nit a número
        await aliadosService.crear({
          ...form,
          nit: Number(form.nit),
        });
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
        label="NIT"
        name="nit"
        type="text"
        value={form.nit}
        onChange={handleChange}
        placeholder="Ej: 900123456"
        error={errores.nit}
        ayuda={
          esEdicion
            ? 'El NIT no se puede modificar'
            : 'Solo números. Es la llave primaria del aliado.'
        }
        required={!esEdicion}
        disabled={guardando || esEdicion}
      />

      <Input
        label="Razón social"
        name="razonSocial"
        value={form.razonSocial}
        onChange={handleChange}
        placeholder="Ej: Empresa XYZ S.A.S."
        error={errores.razonSocial}
        ayuda="Máximo 60 caracteres"
        required
        disabled={guardando}
      />

      <Input
        label="Nombre de contacto"
        name="nombreContacto"
        value={form.nombreContacto}
        onChange={handleChange}
        placeholder="Ej: Juan Pérez"
        error={errores.nombreContacto}
        ayuda="Máximo 60 caracteres"
        required
        disabled={guardando}
      />

      <Input
        label="Correo"
        name="correo"
        type="email"
        value={form.correo}
        onChange={handleChange}
        placeholder="Ej: contacto@empresa.com"
        error={errores.correo}
        ayuda="Máximo 70 caracteres"
        required
        disabled={guardando}
      />

      <Input
        label="Teléfono"
        name="telefono"
        value={form.telefono}
        onChange={handleChange}
        placeholder="Ej: +57 300 123 4567"
        error={errores.telefono}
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

export default FormAliado;