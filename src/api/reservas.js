import axios from 'axios';
import { REST_URL, supabaseHeaders } from '../supabaseClient';

// Instancia de Axios preconfigurada para escribir en Supabase
const api = axios.create({
  baseURL: REST_URL,
  headers: {
    ...supabaseHeaders,
    Prefer: 'return=representation',
  },
});

// ---- LECTURA (fetch) --------------------------------------------------
// Usa la vista reserva_detalle, que ya trae el cliente y el centro
// turístico combinados (útil para el listado/CRUD en pantalla).
export async function obtenerReservas() {
  const url = `${REST_URL}/reserva_detalle?order=fecha_visita.asc`;
  const respuesta = await fetch(url, { method: 'GET', headers: supabaseHeaders });

  if (!respuesta.ok) {
    throw new Error(`No se pudieron cargar las reservas (${respuesta.status}).`);
  }
  return respuesta.json();
}

// ---- ESCRITURA (Axios) -------------------------------------------------

// 1) Crea (o reutiliza) al cliente por su correo y luego crea la reserva.
export async function crearReservaCompleta({ cliente, reserva }) {
  // Busca si el cliente ya existe por email
  const existentes = await axios.get(`${REST_URL}/cliente`, {
    headers: supabaseHeaders,
    params: { email: `eq.${cliente.email}` },
  });

  let clienteId;
  if (existentes.data.length > 0) {
    clienteId = existentes.data[0].id;
  } else {
    const nuevoCliente = await api.post('/cliente', cliente);
    clienteId = nuevoCliente.data[0].id;
  }

  const nuevaReserva = await api.post('/reserva', {
    ...reserva,
    cliente_id: clienteId,
  });

  return nuevaReserva.data[0];
}

// 2) Actualiza el estado (o fecha/hora) de una reserva existente
export async function actualizarReserva(id, cambios) {
  const respuesta = await api.patch(`/reserva?id=eq.${id}`, cambios);
  return respuesta.data[0];
}

// 3) Elimina una reserva
export async function eliminarReserva(id) {
  await api.delete(`/reserva?id=eq.${id}`);
}
