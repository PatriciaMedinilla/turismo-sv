import { useEffect, useState, useCallback } from 'react';
import { obtenerReservas, actualizarReserva, eliminarReserva } from '../api/reservas';
import LoadingState from './LoadingState';
import ErrorState from './ErrorState';

const ESTADOS = ['pendiente', 'confirmada', 'cancelada'];

export default function ReservasList({ refrescarSenal }) {
  const [reservas, setReservas] = useState([]);
  const [estadoCarga, setEstadoCarga] = useState('cargando');
  const [error, setError] = useState('');
  const [editandoId, setEditandoId] = useState(null);
  const [borrador, setBorrador] = useState({});
  const [ocupado, setOcupado] = useState(null); // id de la fila en operación

  const cargar = useCallback(async () => {
    setEstadoCarga('cargando');
    setError('');
    try {
      const datos = await obtenerReservas();
      setReservas(datos);
      setEstadoCarga('exito');
    } catch (err) {
      setError(err.message);
      setEstadoCarga('error');
    }
  }, []);

  useEffect(() => { cargar(); }, [cargar, refrescarSenal]);

  function iniciarEdicion(r) {
    setEditandoId(r.id);
    setBorrador({ estado: r.estado, fecha_visita: r.fecha_visita, hora_visita: r.hora_visita });
  }

  async function guardarEdicion(id) {
    setOcupado(id);
    try {
      await actualizarReserva(id, borrador);
      setEditandoId(null);
      await cargar();
    } catch (err) {
      alert('No se pudo actualizar la reserva: ' + (err.message || ''));
    } finally {
      setOcupado(null);
    }
  }

  async function borrarReserva(id) {
    if (!confirm('¿Eliminar esta reserva? Esta acción no se puede deshacer.')) return;
    setOcupado(id);
    try {
      await eliminarReserva(id);
      await cargar();
    } catch (err) {
      alert('No se pudo eliminar la reserva: ' + (err.message || ''));
    } finally {
      setOcupado(null);
    }
  }

  if (estadoCarga === 'cargando') return <LoadingState mensaje="Cargando tus reservas…" />;
  if (estadoCarga === 'error') return <ErrorState mensaje={error} onReintentar={cargar} />;
  if (reservas.length === 0) {
    return <div className="state-box"><p>Aún no hay reservas registradas. ¡Sé la primera persona en reservar!</p></div>;
  }

  return (
    <div className="reservas-list">
      {reservas.map((r) => (
        <div key={r.id} className="reserva-item">
          <div>
            <div className="who">{r.cliente_nombre}</div>
            <div className="where">{r.centro_nombre} · {r.centro_departamento}</div>
          </div>
          <div className="when">{r.fecha_visita} · {r.hora_visita?.slice(0, 5)}</div>
          <div>
            <span className={`badge-estado ${r.estado}`}>{r.estado}</span>
          </div>
          <div className="reserva-actions">
            <button className="btn-mini" onClick={() => iniciarEdicion(r)} disabled={ocupado === r.id}>Editar</button>
            <button className="btn-mini danger" onClick={() => borrarReserva(r.id)} disabled={ocupado === r.id}>
              {ocupado === r.id ? '…' : 'Eliminar'}
            </button>
          </div>

          {editandoId === r.id && (
            <div className="edit-panel">
              <select
                value={borrador.estado}
                onChange={(e) => setBorrador((b) => ({ ...b, estado: e.target.value }))}
              >
                {ESTADOS.map((e) => <option key={e} value={e}>{e}</option>)}
              </select>
              <input
                type="date"
                value={borrador.fecha_visita}
                onChange={(e) => setBorrador((b) => ({ ...b, fecha_visita: e.target.value }))}
              />
              <input
                type="time"
                value={borrador.hora_visita?.slice(0, 5)}
                onChange={(e) => setBorrador((b) => ({ ...b, hora_visita: e.target.value }))}
              />
              <button className="btn-mini" onClick={() => guardarEdicion(r.id)} disabled={ocupado === r.id}>
                {ocupado === r.id ? 'Guardando…' : 'Guardar'}
              </button>
              <button className="btn-mini" onClick={() => setEditandoId(null)}>Cancelar</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
