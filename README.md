# Portafolio · Sergio González Valenzuela

Sitio estático. Se publica con GitHub Pages desde la carpeta `docs/` de la rama `main`.

- `datos/sitio.json`: fuente única de contenido (casos y CV).
- `fuente/`: CSS (tokens + sitio), JS del tema y la fuente Inter (SIL OFL 1.1, ver `fuente/fuentes/LICENSE.txt`).
- `construir.py`: valida el contenido y genera `docs/`. Sin dependencias.

```
python3 construir.py
```

Vista previa local: servir la carpeta padre de `docs/` bajo `/portafolio/` (el 404 usa esa ruta).
