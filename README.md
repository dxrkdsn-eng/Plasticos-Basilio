# Plásticos Basilio

Landing y catálogo con React, Vite y Tailwind CSS 4.

## Comandos
- `npm install`
- `npm run dev` (desarrollo), `npm run build` (producción), `npm run preview`

## Dónde cambiar cosas
- Datos del negocio (WhatsApp, teléfono, dirección, horario, correo): `src/data/business.js`. Los marcados con `PENDIENTE` son de ejemplo.
- Productos y categorías: `src/data/products.js`. Agrega un objeto a `products` (`id`, `name`, `category`, `description`, `image`, y opcional `keywords` para sinónimos de búsqueda).
- Fotos reales: coloca la foto cuadrada (mínimo 600×600) en `src/assets/products/`, cambia el import en `products.js` o usa una URL en `image`.
- Navegación: `src/data/navigation.js`.

## Modo desarrollador

Panel privado para gestionar productos (precios, costos, stock, imágenes, activar/desactivar). No está enlazado desde el sitio público.

- URL: `/admin.html` (ej. `http://localhost:5173/admin.html`).
- El catálogo público lee la vista `catalogo_publico` de Supabase (sin precios). Si falla, usa los datos locales de `src/data/products.js`.
- Crear el administrador: en Supabase ir a **Authentication > Add user** (correo y contraseña, marcar "Auto confirm"). Luego pedir que a ese usuario se le asigne `app_metadata.role = 'admin'`; sin ese rol la cuenta entra pero verá "Esta cuenta no tiene permiso de administrador."
- Variables opcionales: `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY` (por defecto usa el proyecto actual; la clave publicable es pública por diseño).
