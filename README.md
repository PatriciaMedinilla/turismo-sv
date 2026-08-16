# 🌋 Rutas de El Salvador — Catálogo de Centros Turísticos

Aplicación React (Vite) que consume una base de datos en **Supabase** para mostrar un
catálogo de destinos turísticos de El Salvador, con reservas mediante un formulario
controlado con validaciones dinámicas en tiempo real, y un panel CRUD para gestionar
esas reservas.

Cumple los requisitos de la actividad **"Aplicación React con Backend Cloud"**:
landing page con colores pastel, consumo de datos desde Supabase con renderizado
condicional (carga / éxito / error), y un formulario para agregar registros con
validación antes del envío.

## 🗂️ Estructura

```
turismo-sv/
├─ database/
│  └─ schema.sql          ← Ejecutar en el SQL Editor de Supabase
├─ src/
│  ├─ api/
│  │  ├─ centros.js        ← Lectura con Fetch API
│  │  └─ reservas.js       ← Lectura con Fetch, escritura con Axios
│  ├─ components/          ← Navbar, Hero, CentrosGrid, ReservaForm, ReservasList, etc.
│  ├─ supabaseClient.js     ← Configuración del endpoint REST de Supabase
│  ├─ App.jsx
│  └─ index.css             ← Sistema de diseño pastel
├─ .env.example
└─ package.json
```

## 🚀 Puesta en marcha

### 1) Crear el proyecto en Supabase
1. Entra a [supabase.com](https://supabase.com) y crea un proyecto nuevo (gratis).
2. Ve a **SQL Editor** → pega el contenido de `database/schema.sql` → **Run**.
   Esto crea las tablas `centro_turistico`, `cliente`, `reserva`, la vista
   `reserva_detalle`, las políticas de seguridad (RLS) y ocho destinos de ejemplo.
3. Ve a **Project Settings → API** y copia:
   - `Project URL`
   - `anon public key`

### 2) Configurar el proyecto localmente
```bash
cd turismo-sv
cp .env.example .env
# Edita .env y pega tu URL y anon key
npm install
npm run dev
```

La app queda disponible en `http://localhost:5173`.

### 3) Subir a GitHub
```bash
git init
git add .
git commit -m "Catálogo de centros turísticos de El Salvador"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/turismo-sv.git
git push -u origin main
```
Verifica que el repositorio quede **público** antes de entregarlo.

## 🧩 Cómo cumple cada requisito

| Requisito | Dónde |
|---|---|
| Landing page pastel y elegante | `Hero.jsx`, `index.css` |
| Consumo de datos de Supabase | `api/centros.js` (`fetch`), `api/reservas.js` (`fetch` + `axios`) |
| Renderizado condicional (carga/éxito/error) | `CentrosGrid.jsx`, `ReservasList.jsx`, `LoadingState.jsx`, `ErrorState.jsx` |
| Formulario con validaciones dinámicas | `ReservaForm.jsx` (valida en cada cambio, antes de enviar) |
| Botones para seleccionar centro turístico | `CentroCard.jsx` |
| CRUD de reservas (crear, leer, actualizar, eliminar) | `ReservasList.jsx` + `api/reservas.js` |
| Tablas `CentroTuristico`, `cliente`, `Reserva` | `database/schema.sql` |

## 📤 Antes de entregar
- Confirma que el repositorio en GitHub es público y el enlace funciona.
- Sube el archivo `.txt` solicitado en Moodle con el enlace del repositorio.
- Verifica que el `.env` **no** se suba a GitHub (ya está en `.gitignore`).
