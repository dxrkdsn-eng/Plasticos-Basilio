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
