# 🌋 Rutas de El Salvador — Catálogo de Centros Turísticos

Aplicación React (Vite) que consume una base de datos en **Supabase** para mostrar un
catálogo de destinos turísticos de El Salvador, con reservas mediante un formulario
controlado con validaciones dinámicas en tiempo real, y un panel CRUD para gestionar
esas reservas.

**"Aplicación React con Backend Cloud"**:
Landing page consume datos desde Supabase con renderizado condicional (carga / éxito / error), y un formulario para agregar registros con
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
1. Acceder al sitio web [supabase.com](https://supabase.com) y crea un proyecto nuevo (gratis).
2. Acceder a la opción **SQL Editor** → pega el contenido de `database/schema.sql` → **Run**.
   Esto crea las tablas `centro_turistico`, `cliente`, `reserva`, la vista
   `reserva_detalle`, las políticas de seguridad (RLS) y ocho destinos de ejemplo.
3. Activar la opción **Project Settings → API** y copia:
   - `Project URL`
   - `anon public key`

### 2) Configurar el proyecto localmente
```bash
Abrir carpeta del proyecto: turismo-sv
Activar el archivo: .env.example .env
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


