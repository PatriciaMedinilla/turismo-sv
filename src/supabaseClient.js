// Configuración del backend Supabase.
// Los valores reales se definen en un archivo .env (ver .env.example)
// y Vite los expone como import.meta.env.VITE_*

export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Cabeceras estándar que exige la API REST autogenerada de Supabase (PostgREST)
export const supabaseHeaders = {
  apikey: SUPABASE_ANON_KEY,
  Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
  'Content-Type': 'application/json',
};

// Endpoint base de la API REST de la base de datos
export const REST_URL = `${SUPABASE_URL}/rest/v1`;
