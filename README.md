# AxoSense — Landing Page

Landing de AxoSense hecha a partir del diseño en Figma (frame desktop de 1440px), con una versión responsive para tablet y mobile.

🔗 **Sitio en vivo:** https://itztomitox.github.io/axosense-landing/

## ¿De qué se trata?

**AxoSense** es una marca (proyecto académico de Diseño Gráfico I) que crea productos funcionales y amigables para **niños y jóvenes con neurodivergencia** y para las familias que los acompañan. La idea central es *acompañar, no corregir*: productos útiles en el día a día, con una estética cálida que los chicos quieran usar.

El nombre y la mascota vienen del **axolote**, un animal que conserva sus rasgos jóvenes toda la vida, puede regenerarse y siempre parece sonreír. Para la marca representa la **resiliencia**, la **autenticidad** y la **aceptación de uno mismo**.

La landing presenta la marca y está organizada en estas secciones:

- **Hero:** propuesta de valor ("Productos que acompañan cada forma de sentir") y accesos a productos y a la marca.
- **Productos destacados:** auriculares con cancelación de ruido, tablero de rutinas visual con pictogramas y estuche de comunicación con tarjetas.
- **Nuestra inspiración:** por qué el axolote es el corazón de AxoSense.
- **Por qué AxoSense:** sus cuatro pilares: funcional, amigable, inclusivo y pensado también para la familia.
- **Testimonios:** experiencias de familias que usan los productos.
- **Newsletter:** suscripción para recibir guías, novedades y descuentos.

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
