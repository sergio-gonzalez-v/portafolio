# Portafolio · Sergio González Valenzuela (v2)

Sitio estático en HTML, CSS y JavaScript, sin dependencias ni paso de build. Se publica con GitHub Pages desde la carpeta `docs/` de la rama `main`.

- `docs/index.html`: página única (hero, casos destacados, grilla filtrable, experiencia y contacto).
- `docs/js/proyectos.js`: contenido de los 10 casos. Para editar un texto, se cambia solo este archivo.
- `docs/js/app.js`: tema claro/oscuro, filtros y ficha de cada caso (`#caso/<id>`) con navegación Anterior / Siguiente.
- `docs/css/styles.css`: tokens, temas, layout responsive, micro-interacciones e impresión del CV.

Vista previa local:

```
python3 -m http.server 8080 --directory docs
```

La versión 1 (prototipo con build en Python) queda en el historial de git.
