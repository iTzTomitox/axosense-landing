# AxoSense — Landing Page

Landing de AxoSense hecha a partir del diseño en Figma (frame desktop de 1440px), con una versión responsive para tablet y mobile.

🔗 **Sitio en vivo:** https://itztomitox.github.io/axosense-landing/

## Estructura

```
index.html          Página
css/styles.css      Estilos (desktop + breakpoints 1200 / 960 / 640px)
js/main.js          Menú mobile y validación del formulario de newsletter
assets/img/         Imágenes, logos, íconos y fondos exportados de Figma
assets/fonts/       Poppins y Jost (self-hosted, licencia OFL)
```

## Ver en local

Abrí `index.html` en el navegador o levantá un servidor estático:

```bash
python3 -m http.server 8000
```

## Publicar con GitHub Pages

Settings → Pages → Deploy from a branch → `main` / root.

## Notas

- El wordmark "AxoSense" usa la tipografía Ameda (no es web font), así que el logo se exportó de Figma como SVG con el texto vectorizado.
- La versión mobile no existe en Figma: se diseñó siguiendo el sistema visual de desktop (menú hamburguesa, grillas en 1 columna, CTAs a ancho completo, newsletter apilado).
- El formulario de newsletter es una demo y no envía datos.
