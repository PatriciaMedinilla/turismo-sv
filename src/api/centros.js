import { REST_URL, supabaseHeaders } from '../supabaseClient';

// Lectura de datos con la Fetch API nativa, tal como pide la actividad.
// Consume el endpoint REST autogenerado por Supabase (PostgREST) sobre
// la tabla centro_turistico.
export async function obtenerCentrosTuristicos() {
  const url = `${REST_URL}/centro_turistico?activo=eq.true&order=nombre.asc`;

  const respuesta = await fetch(url, {
    method: 'GET',
    headers: supabaseHeaders,
  });

  if (!respuesta.ok) {
    const detalle = await respuesta.text();
    throw new Error(`No se pudieron cargar los centros turísticos (${respuesta.status}). ${detalle}`);
  }

  return respuesta.json();
}
