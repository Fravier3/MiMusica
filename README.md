# Mi Música

PWA en español para abrir listas y artistas en YouTube Music desde cinco categorías.

## Desarrollo

Requiere Node.js 24. Instala las dependencias con `npm ci` e inicia el servidor con `npm run dev`. `npm run build` genera `dist/`, que se publica mediante GitHub Pages.

El catálogo está en `src/catalog.js`. Cada entrada tiene un nombre y un enlace HTTPS de YouTube Music.
