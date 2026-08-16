-- =============================================================
--  Catálogo de Centros Turísticos de El Salvador
--  Esquema de base de datos para Supabase (PostgreSQL)
-- =============================================================
--  Tablas: centro_turistico, cliente, reserva
--  Ejecutar este script completo en el SQL Editor de Supabase
-- =============================================================

-- Extensión para generar UUID (ya viene habilitada en Supabase,
-- pero se deja por si se ejecuta en un Postgres limpio)
create extension if not exists "pgcrypto";

-- -------------------------------------------------------------
-- 1) CENTRO TURÍSTICO
-- -------------------------------------------------------------
create table if not exists public.centro_turistico (
  id              uuid primary key default gen_random_uuid(),
  nombre          text not null,
  categoria       text not null check (
                    categoria in ('Playa', 'Volcán', 'Pueblo Mágico', 'Sitio Arqueológico', 'Naturaleza', 'Aventura')
                  ),
  departamento    text not null,
  descripcion     text not null,
  imagen_url      text,
  precio_entrada  numeric(8,2) not null default 0 check (precio_entrada >= 0),
  capacidad_dia   integer not null default 50 check (capacidad_dia > 0),
  activo          boolean not null default true,
  creado_en       timestamptz not null default now()
);

comment on table public.centro_turistico is 'Catálogo de destinos turísticos de El Salvador';

-- -------------------------------------------------------------
-- 2) CLIENTE
-- -------------------------------------------------------------
create table if not exists public.cliente (
  id              uuid primary key default gen_random_uuid(),
  nombre_completo text not null,
  email           text not null unique,
  telefono        text not null,
  dui             text, -- documento opcional
  creado_en       timestamptz not null default now()
);

comment on table public.cliente is 'Personas que realizan reservas';

-- -------------------------------------------------------------
-- 3) RESERVA (tabla relacional entre cliente y centro_turistico)
-- -------------------------------------------------------------
create table if not exists public.reserva (
  id                  uuid primary key default gen_random_uuid(),
  cliente_id          uuid not null references public.cliente(id) on delete cascade,
  centro_turistico_id uuid not null references public.centro_turistico(id) on delete cascade,
  fecha_visita        date not null,
  hora_visita         time not null,
  cantidad_personas   integer not null check (cantidad_personas between 1 and 50),
  estado              text not null default 'pendiente' check (
                        estado in ('pendiente', 'confirmada', 'cancelada')
                      ),
  notas               text,
  creado_en           timestamptz not null default now(),
  constraint fecha_futura check (fecha_visita >= current_date)
);

comment on table public.reserva is 'Relaciona un cliente con un centro turístico en una fecha/hora determinada';

create index if not exists idx_reserva_cliente on public.reserva(cliente_id);
create index if not exists idx_reserva_centro on public.reserva(centro_turistico_id);

-- -------------------------------------------------------------
-- VISTA para leer reservas con datos ya combinados
-- (útil para el listado / CRUD desde React)
-- -------------------------------------------------------------
create or replace view public.reserva_detalle as
select
  r.id,
  r.fecha_visita,
  r.hora_visita,
  r.cantidad_personas,
  r.estado,
  r.notas,
  r.creado_en,
  c.id as cliente_id,
  c.nombre_completo as cliente_nombre,
  c.email as cliente_email,
  c.telefono as cliente_telefono,
  ct.id as centro_id,
  ct.nombre as centro_nombre,
  ct.categoria as centro_categoria,
  ct.departamento as centro_departamento,
  ct.imagen_url as centro_imagen_url
from public.reserva r
join public.cliente c on c.id = r.cliente_id
join public.centro_turistico ct on ct.id = r.centro_turistico_id;

-- -------------------------------------------------------------
-- SEGURIDAD (RLS) — habilitada con políticas abiertas para fines
-- académicos. En producción se restringiría por usuario autenticado.
-- -------------------------------------------------------------
alter table public.centro_turistico enable row level security;
alter table public.cliente enable row level security;
alter table public.reserva enable row level security;

create policy "Lectura pública de centros" on public.centro_turistico
  for select using (true);

create policy "Lectura pública de clientes" on public.cliente
  for select using (true);
create policy "Inserción pública de clientes" on public.cliente
  for insert with check (true);

create policy "Lectura pública de reservas" on public.reserva
  for select using (true);
create policy "Inserción pública de reservas" on public.reserva
  for insert with check (true);
create policy "Actualización pública de reservas" on public.reserva
  for update using (true);
create policy "Eliminación pública de reservas" on public.reserva
  for delete using (true);

-- -------------------------------------------------------------
-- DATOS SEMILLA — Destinos turísticos reales de El Salvador
-- -------------------------------------------------------------
insert into public.centro_turistico (nombre, categoria, departamento, descripcion, imagen_url, precio_entrada, capacidad_dia)
values
  ('Playa El Tunco', 'Playa', 'La Libertad',
   'Playa volcánica de arena negra, epicentro del surf salvadoreño, con un ambiente bohemio de restaurantes y hospedajes frente al mar.',
   'https://images.unsplash.com/photo-1551632811-561732d1e306', 0, 200),

  ('Volcán de Izalco', 'Volcán', 'Sonsonate',
   'Conocido como el "Faro del Pacífico", este cono casi perfecto ofrece una caminata exigente con vistas al Parque Nacional Los Volcanes.',
   'https://images.unsplash.com/photo-1610125532432-5e885d55eb0a', 3.00, 80),

  ('Juayúa (Ruta de las Flores)', 'Pueblo Mágico', 'Sonsonate',
   'Pueblo colorido famoso por su feria gastronómica de fin de semana, murales y cascadas cercanas como Los Chorros de la Calera.',
   'https://images.unsplash.com/photo-1533107862482-0e6974b06ec4', 0, 300),

  ('Joya de Cerén', 'Sitio Arqueológico', 'La Libertad',
   'Patrimonio de la Humanidad por la UNESCO, la "Pompeya de América" preserva una aldea maya sepultada por ceniza volcánica.',
   'https://images.unsplash.com/photo-1518638150340-f706e86654de', 3.00, 60),

  ('Suchitoto', 'Pueblo Mágico', 'Cuscatlán',
   'Ciudad colonial de calles empedradas, arte local y el Lago Suchitlán, ideal para el turismo cultural y de naturaleza.',
   'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e', 0, 250),

  ('El Boquerón', 'Volcán', 'San Salvador',
   'Cráter del volcán de San Salvador con senderos guiados y miradores hacia la capital y el Lago de Coatepeque.',
   'https://images.unsplash.com/photo-1533105079780-92b9be482077', 1.00, 150),

  ('Lago de Coatepeque', 'Naturaleza', 'Santa Ana',
   'Lago de origen volcánico de aguas turquesa, rodeado de restaurantes flotantes y actividades acuáticas.',
   'https://images.unsplash.com/photo-1500375592092-40eb2168fd21', 0, 200),

  ('Barra de Santiago', 'Naturaleza', 'Ahuachapán',
   'Área natural protegida con manglares, avistamiento de tortugas marinas y playas tranquilas del Pacífico.',
   'https://images.unsplash.com/photo-1544551763-46a013bb70d5', 2.00, 100)
on conflict do nothing;
