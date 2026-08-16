import { useState, useMemo } from 'react';
import { crearReservaCompleta } from '../api/reservas';

const ESTADO_INICIAL = {
  nombre_completo: '',
  email: '',
  telefono: '',
  fecha_visita: '',
  hora_visita: '',
  cantidad_personas: 2,
  notas: '',
};

// Reglas de validación por campo. Cada función recibe el valor actual
// y el resto del formulario (útil para reglas cruzadas, como la fecha).
const REGLAS = {
  nombre_completo: (v) => {
    if (!v.trim()) return 'Escribe tu nombre completo.';
    if (v.trim().length < 4) return 'El nombre es demasiado corto.';
    if (!/^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]+$/.test(v)) return 'Usa solo letras y espacios.';
    return '';
  },
  email: (v) => {
    if (!v.trim()) return 'El correo es obligatorio.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Ingresa un correo válido.';
    return '';
  },
  telefono: (v) => {
    if (!v.trim()) return 'El teléfono es obligatorio.';
    if (!/^[267]\d{7}$/.test(v.replace(/[\s-]/g, ''))) {
      return 'Usa un número salvadoreño válido de 8 dígitos (ej. 7123 4567).';
    }
    return '';
  },
  centro: (_v, form) => (!form.centroId ? 'Selecciona un centro turístico en el catálogo.' : ''),
  fecha_visita: (v) => {
    if (!v) return 'Elige una fecha de visita.';
    const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
    if (new Date(`${v}T00:00:00`) < hoy) return 'La fecha no puede ser en el pasado.';
    return '';
  },
  hora_visita: (v) => (!v ? 'Elige una hora de visita.' : ''),
  cantidad_personas: (v) => {
    const n = Number(v);
    if (!n || n < 1) return 'Debe ser al menos 1 persona.';
    if (n > 20) return 'Máximo 20 personas por reserva en línea.';
    return '';
  },
};

export default function ReservaForm({ centroSeleccionado, onReservaCreada }) {
  const [form, setForm] = useState(ESTADO_INICIAL);
  const [tocado, setTocado] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [mensaje, setMensaje] = useState(null); // { tipo: 'ok' | 'error', texto }

  const formConCentro = useMemo(
    () => ({ ...form, centroId: centroSeleccionado?.id }),
    [form, centroSeleccionado]
  );

  // Validación dinámica: se recalcula en cada tecla/cambio
  const errores = useMemo(() => {
    const salida = {};
    for (const campo of Object.keys(REGLAS)) {
      const valor = campo === 'centro' ? null : form[campo];
      salida[campo] = REGLAS[campo](valor, formConCentro);
    }
    return salida;
  }, [form, formConCentro]);

  const formularioValido = Object.values(errores).every((e) => !e);

  function manejarCambio(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function manejarBlur(e) {
    setTocado((prev) => ({ ...prev, [e.target.name]: true }));
  }

  function mostrarError(campo) {
    return (tocado[campo] || tocado.__enviado) && errores[campo];
  }

  async function manejarEnvio(e) {
    e.preventDefault();
    setTocado((prev) => ({ ...prev, __enviado: true, centro: true }));
    if (!formularioValido) {
      setMensaje({ tipo: 'error', texto: 'Revisa los campos marcados antes de continuar.' });
      return;
    }

    setEnviando(true);
    setMensaje(null);
    try {
      await crearReservaCompleta({
        cliente: {
          nombre_completo: form.nombre_completo.trim(),
          email: form.email.trim().toLowerCase(),
          telefono: form.telefono.trim(),
        },
        reserva: {
          centro_turistico_id: centroSeleccionado.id,
          fecha_visita: form.fecha_visita,
          hora_visita: form.hora_visita,
          cantidad_personas: Number(form.cantidad_personas),
          notas: form.notas.trim() || null,
        },
      });
      setMensaje({ tipo: 'ok', texto: '¡Reserva creada con éxito! Te esperamos en ' + centroSeleccionado.nombre + '.' });
      setForm(ESTADO_INICIAL);
      setTocado({});
      onReservaCreada?.();
    } catch (err) {
      setMensaje({ tipo: 'error', texto: err.response?.data?.message || err.message || 'No se pudo guardar la reserva.' });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="reserva-panel" id="reservar">
      <h3>Reserva tu visita</h3>
      <p className="sub">
        {centroSeleccionado
          ? <>Estás reservando para <strong>{centroSeleccionado.nombre}</strong>.</>
          : 'Elige un centro turístico en el catálogo de arriba para comenzar.'}
      </p>

      <form onSubmit={manejarEnvio} noValidate>
        <div className="form-grid">
          <div className={`form-field ${mostrarError('nombre_completo') ? 'has-error' : ''}`}>
            <label htmlFor="nombre_completo">Nombre completo</label>
            <input
              id="nombre_completo" name="nombre_completo" type="text"
              value={form.nombre_completo} onChange={manejarCambio} onBlur={manejarBlur}
              placeholder="Ej. Ana Martínez"
            />
            {mostrarError('nombre_completo') && <span className="field-error">{errores.nombre_completo}</span>}
          </div>

          <div className={`form-field ${mostrarError('email') ? 'has-error' : ''}`}>
            <label htmlFor="email">Correo electrónico</label>
            <input
              id="email" name="email" type="email"
              value={form.email} onChange={manejarCambio} onBlur={manejarBlur}
              placeholder="ana@correo.com"
            />
            {mostrarError('email') && <span className="field-error">{errores.email}</span>}
          </div>

          <div className={`form-field ${mostrarError('telefono') ? 'has-error' : ''}`}>
            <label htmlFor="telefono">Teléfono</label>
            <input
              id="telefono" name="telefono" type="tel"
              value={form.telefono} onChange={manejarCambio} onBlur={manejarBlur}
              placeholder="7123 4567"
            />
            {mostrarError('telefono') ? (
              <span className="field-error">{errores.telefono}</span>
            ) : (
              <span className="field-hint">8 dígitos, inicia con 2, 6 o 7.</span>
            )}
          </div>

          <div className={`form-field ${mostrarError('cantidad_personas') ? 'has-error' : ''}`}>
            <label htmlFor="cantidad_personas">Cantidad de personas</label>
            <input
              id="cantidad_personas" name="cantidad_personas" type="number" min="1" max="20"
              value={form.cantidad_personas} onChange={manejarCambio} onBlur={manejarBlur}
            />
            {mostrarError('cantidad_personas') && <span className="field-error">{errores.cantidad_personas}</span>}
          </div>

          <div className={`form-field ${mostrarError('fecha_visita') ? 'has-error' : ''}`}>
            <label htmlFor="fecha_visita">Fecha de visita</label>
            <input
              id="fecha_visita" name="fecha_visita" type="date"
              value={form.fecha_visita} onChange={manejarCambio} onBlur={manejarBlur}
            />
            {mostrarError('fecha_visita') && <span className="field-error">{errores.fecha_visita}</span>}
          </div>

          <div className={`form-field ${mostrarError('hora_visita') ? 'has-error' : ''}`}>
            <label htmlFor="hora_visita">Hora de visita</label>
            <input
              id="hora_visita" name="hora_visita" type="time"
              value={form.hora_visita} onChange={manejarCambio} onBlur={manejarBlur}
            />
            {mostrarError('hora_visita') && <span className="field-error">{errores.hora_visita}</span>}
          </div>

          <div className="form-field full">
            <label htmlFor="notas">Notas (opcional)</label>
            <textarea
              id="notas" name="notas" rows="3"
              value={form.notas} onChange={manejarCambio}
              placeholder="Alergias, accesibilidad, ocasión especial…"
            />
          </div>

          {tocado.__enviado && errores.centro && (
            <div className="form-field full">
              <span className="field-error">{errores.centro}</span>
            </div>
          )}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={enviando}>
            {enviando ? 'Guardando…' : 'Confirmar reserva'}
          </button>
          {mensaje && (
            <span className={`form-msg ${mensaje.tipo === 'ok' ? 'ok' : 'error'}`}>{mensaje.texto}</span>
          )}
        </div>
      </form>
    </div>
  );
}
