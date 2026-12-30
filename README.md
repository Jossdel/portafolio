# Portafolio — Josue Delgadillo

Portafolio personal hecho con React y Vite. Es un sitio estático, sin backend.

## Desarrollo

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # genera /dist
npm run preview   # sirve /dist para revisarlo como en producción
```

## Editar el contenido

Todo el contenido está en [`src/data.js`](src/data.js): perfil, disponibilidad, "Sobre mí", proyectos, experiencia, formación y tecnologías.

- Lo que todavía no tengas déjalo en `null` (o `[]`). La web lo muestra marcado como **Pendiente**.
- Las imágenes van en `public/` y se referencian con `asset("/ruta")`, para que funcionen en GitHub Pages.
- `disponible: true/false` cambia el indicador de disponibilidad.

## Publicar en GitHub Pages

1. En GitHub: **Settings → Pages → Source: GitHub Actions** (solo la primera vez).
2. Haz push a `main`. El workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) compila y publica.
3. El sitio queda en `https://jossdel.github.io/portafolio/`.

`vite.config.js` usa `base: './'` (rutas relativas). Así el sitio funciona desde cualquier subdirectorio. La navegación es por anclas (`#proyectos`), por lo que no hay errores 404 al recargar.
