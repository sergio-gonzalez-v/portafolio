#!/usr/bin/env python3
"""Genera el sitio estático en docs/ desde datos/sitio.json (D-27, RN-39). Sin dependencias.

Uso:  python3 construir.py
Publicación: GitHub Pages, rama main, carpeta /docs (repo `portafolio`, D-35).
Antes de construir valida las reglas de contenido; si alguna falla, no genera nada.
"""
import html
import json
import re
import shutil
import sys
from datetime import date
from pathlib import Path

RAIZ = Path(__file__).resolve().parent
SALIDA = RAIZ / "docs"
BASE_404 = "/portafolio/"  # 404.html se sirve en cualquier ruta: necesita rutas absolutas.

TIPOS = {  # RN-01: etiqueta literal por tipo
    "medido": "Resultado medido",
    "investigacion": "Dato de investigación",
    "proyeccion": "Proyección",
}
ORDEN = ["contactabilidad-siebel", "entel-autoservicio-ia", "amida", "metodo-ia",
         "personalizacion-entel", "ondemand-walmart", "fazil"]  # RN-05, RN-38

e = html.escape


# ---------- Validación de reglas (se detiene si algo falla) ----------
def validar(d):
    errores = []
    texto_total = json.dumps(d, ensure_ascii=False)
    if re.search(r"\+?56\s?9|\btel[eé]fono\b", texto_total, re.I):
        errores.append("RN-26: aparece un teléfono o la palabra teléfono en los datos.")
    if "$" in texto_total or re.search(r"\bCLP\b|\bUSD\b|millones", texto_total):
        errores.append("RN-03/RN-19: aparece un monto de dinero.")
    if "[CONTENIDO PENDIENTE]" in texto_total or "PENDIENTE" in texto_total:
        errores.append("CLAUDE.md (prototipo): hay contenido marcado como pendiente.")
    ids = [c["id"] for c in d["casos"]]
    if ids != ORDEN:
        errores.append(f"RN-05: el orden de casos no coincide: {ids}")
    for c in d["casos"]:
        for m in c.get("metricas", []):
            if m.get("tipo") not in TIPOS:
                errores.append(f"RN-02: métrica sin tipo válido en {c['id']}: {m.get('valor')}")
            # RN-19: ningún número de 4+ cifras (volúmenes) en el valor de una métrica
            if re.search(r"\d{1,3}\.\d{3}|\d{4,}", m["valor"]):
                errores.append(f"RN-19: posible volumen en {c['id']}: {m['valor']}")
        if c["nivel"] == "impacto" and len([m for m in c["metricas"] if m.get("tarjeta")]) not in (1, 2):
            errores.append(f"Tarjeta de {c['id']}: debe mostrar 1 o 2 métricas.")
        if c["nivel"] == "metodo":
            nombres = [s[0] for s in c["secciones"]]
            for parte in ("Qué hice yo", "Qué hizo la IA", "Qué falló"):  # RN-07
                if parte not in nombres:
                    errores.append(f"RN-07: falta '{parte}' en {c['id']}.")
            for _, url in c.get("enlaces", []):
                if "sergio-gonzalez-v.github.io/encaja" in url:
                    errores.append("D-10/RN-23: no se enlaza la producción de Encaja (D-34 abierta).")
    if errores:
        print("No se generó el sitio. Reglas incumplidas:")
        for x in errores:
            print("  -", x)
        sys.exit(1)


# ---------- Piezas ----------
SOL = '<svg class="sol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
LUNA = '<svg class="luna" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'


def pagina(d, titulo, descripcion, cuerpo, pref, activa=None, en_cv=False):
    p = d["persona"]
    def nav(href, txt, clave, ev=""):
        cur = ' aria-current="page"' if activa == clave else ""
        return f'<a href="{href}"{cur}{ev}>{txt}</a>'
    enlace_cv_pie = "" if en_cv else f'<a href="{pref}cv/" data-ev="cv_view" data-entry-point="nav">Ver CV</a>'  # RN-41
    return f"""<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(titulo)}</title>
<meta name="description" content="{e(descripcion)}">
<script>(function(){{var r=document.documentElement;r.className='js';try{{var t=localStorage.getItem('tema');if(t==='dark'||t==='light')r.setAttribute('data-theme',t);}}catch(e){{}}}})();</script>
<link rel="stylesheet" href="{pref}css/tokens.css">
<link rel="stylesheet" href="{pref}css/sitio.css">
<link rel="icon" href="{pref}favicon.svg" type="image/svg+xml">
</head>
<body>
<a class="saltar" href="#principal">Saltar al contenido</a>
<header class="cabecera">
  <div class="cabecera-in">
    <a class="marca" href="{pref}"><span class="largo">{e(p['nombre_corto'])}</span><span class="mono" aria-hidden="true">{e(p['monograma'])}</span><span class="sr">{e(p['nombre_corto'])}, inicio</span></a>
    <nav class="nav" aria-label="Principal">
      {nav(pref + '#casos', 'Casos', 'casos')}
      {nav(pref + 'cv/', 'CV', 'cv', ' data-ev="cv_view" data-entry-point="nav"')}
      {nav(pref + '#contacto', 'Contacto', 'contacto')}
      <button class="tema" type="button" aria-label="Cambiar a tema oscuro">{LUNA}{SOL}</button>
    </nav>
  </div>
</header>
<main id="principal">
{cuerpo}
</main>
<footer class="pie">
  <div class="pie-in"><span>{e(p['nombre'])} · {date.today().year}</span>{enlace_cv_pie}</div>
</footer>
<script src="{pref}js/tema.js" defer></script>
</body>
</html>
"""


def metrica(m):
    return (f'<li class="metrica"><span class="tipo tipo-{m["tipo"]}">{TIPOS[m["tipo"]]}</span>'
            f'<span class="valor">{e(m["valor"])}</span><span class="desc">{e(m["descripcion"])}</span></li>')


def contacto(d):
    p, c = d["persona"], d["contacto"]
    return f"""<section class="contacto" id="contacto" aria-labelledby="t-contacto">
  <h2 class="h2" id="t-contacto">{e(c['titulo'])}</h2>
  <p class="secundario">{e(c['texto'])}</p>
  <a class="email" href="mailto:{e(p['email'])}" data-ev="contact_click" data-channel="email">{e(p['email'])}</a>
  <div><a class="boton contorno" href="{e(p['linkedin'])}" target="_blank" rel="noopener" data-ev="contact_click" data-channel="linkedin">LinkedIn <span aria-hidden="true">→</span><span class="sr"> (abre en una pestaña nueva)</span></a></div>
</section>"""


# ---------- Páginas ----------
def inicio(d):
    p = d["persona"]
    casos = {c["id"]: c for c in d["casos"]}
    tarjetas = []
    for c in [x for x in d["casos"] if x["nivel"] == "impacto"]:
        ms = "".join(metrica(m) for m in c["metricas"] if m.get("tarjeta"))
        tarjetas.append(f"""<li class="tarjeta">
  <p class="overline">{e(c['empresa_periodo'])}</p>
  <h3 class="h3">{e(c['titulo'])}</h3>
  <p class="problema">{e(c['problema'])}</p>
  <ul class="metricas">{ms}</ul>
  <a class="leer" href="casos/{c['id']}/" data-ev="case_open" data-case-id="{c['id']}" data-case-tier="impacto">Leer caso <span aria-hidden="true">→</span><span class="sr">: {e(c['titulo'])}</span></a>
</li>""")
    m = casos["metodo-ia"]; tm = m["tarjeta_metodo"]
    metodo = f"""<article class="tarjeta metodo">
  <p class="overline">{e(m['empresa_periodo'])}</p>
  <h3 class="h3">{e(m['titulo'])}</h3>
  <dl><dt>Qué hice yo</dt><dd>{e(tm['yo'])}</dd><dt>Qué hizo la IA</dt><dd>{e(tm['ia'])}</dd><dt>Qué falló</dt><dd>{e(tm['fallo'])}</dd></dl>
  <a class="leer" href="casos/metodo-ia/" data-ev="case_open" data-case-id="metodo-ia" data-case-tier="metodo">Leer caso <span aria-hidden="true">→</span><span class="sr">: {e(m['titulo'])}</span></a>
</article>"""
    lista = "".join(f"""<li><div class="texto"><a href="casos/{c['id']}/" data-ev="case_open" data-case-id="{c['id']}" data-case-tier="lista">{e(c['titulo'])}</a><span class="body-sm secundario">{e(c['empresa_periodo'])}</span></div><span class="flecha" aria-hidden="true">→</span></li>"""
                    for c in d["casos"] if c["nivel"] == "lista")
    cuerpo = f"""<div class="contenido">
<section class="hero" aria-labelledby="t-nombre">
  <h1 class="display" id="t-nombre">{e(p['nombre'])}</h1>
  <p class="h2 secundario">{e(p['rol'])}</p>
  <p class="body-lg frase">{e(p['frase'])}</p>
  <div class="acciones">
    <a class="boton primario" href="#casos">Ver casos</a>
    <a class="boton contorno" href="cv/" data-ev="cv_view" data-entry-point="hero">Ver CV</a>
  </div>
</section>
<section class="seccion" id="casos" aria-labelledby="t-casos" style="gap: var(--space-6)">
  <h2 class="h1" id="t-casos">Casos</h2>
  <ul class="tarjetas">{''.join(tarjetas)}</ul>
  {metodo}
</section>
<section class="seccion" aria-labelledby="t-otros">
  <h2 class="h2" id="t-otros">Otros proyectos</h2>
  <ul class="lista">{lista}</ul>
</section>
{contacto(d)}
</div>"""
    return pagina(d, f"{p['nombre']} · {p['rol']}", p["frase"], cuerpo, "", activa=None)


def ficha(d, c):
    pref = "../../"
    secs = []
    def bloque(titulo, parrafos, modo=None):
        if modo == "lista":
            cuerpo = "<ul>" + "".join(f"<li>{e(x)}</li>" for x in parrafos) + "</ul>"
        else:
            cuerpo = "".join(f"<p>{e(x)}</p>" for x in parrafos)
        return f'<section class="seccion"><h2 class="h2">{e(titulo)}</h2>{cuerpo}</section>'
    for s in c["secciones"]:
        secs.append(bloque(s[0], s[1], s[2] if len(s) > 2 else None))
    if c["metricas"]:  # RN-36: sin métricas, sin sección
        secs.append(f'<section class="seccion"><h2 class="h2">Resultados</h2><ul class="metricas">{"".join(metrica(m) for m in c["metricas"])}</ul></section>')
    if c.get("aprendizaje"):
        secs.append(bloque("Lo que aprendí", c["aprendizaje"]))
    if c.get("enlaces"):
        li = "".join(f'<li><a href="{e(u)}" target="_blank" rel="noopener">{e(t)} <span aria-hidden="true">↗</span><span class="sr"> (abre en una pestaña nueva)</span></a></li>' for t, u in c["enlaces"])
        secs.append(f'<section class="seccion"><h2 class="h2">Enlaces</h2><ul class="enlaces">{li}</ul></section>')
    i = ORDEN.index(c["id"])
    sig = next(x for x in d["casos"] if x["id"] == ORDEN[(i + 1) % len(ORDEN)])  # RN-38
    sub = f'<p class="body-lg secundario">{e(c["subtitulo"])}</p>' if c.get("subtitulo") else ""  # RN-42
    cuerpo = f"""<div class="contenido lectura">
<header class="encabezado">
  <p class="overline">{e(c['empresa_periodo'])}</p>
  <h1 class="h1">{e(c['titulo'])}</h1>
  {sub}
</header>
{''.join(secs)}
<nav class="nav-ficha" aria-label="Navegación del caso">
  <a class="boton contorno" href="{pref}cv/" data-ev="cv_view" data-entry-point="caso">Ver CV</a>
  <a class="boton primario" href="{pref}casos/{sig['id']}/" data-ev="case_open" data-case-id="{sig['id']}" data-case-tier="{sig['nivel']}"><span class="largo">Siguiente caso: {e(sig['titulo'])}</span><span class="corto">Siguiente caso</span> <span aria-hidden="true">→</span></a>
</nav>
{contacto(d)}
</div>"""
    desc = c.get("problema") or c["secciones"][0][1][0]
    return pagina(d, f"{c['titulo']} · {d['persona']['nombre_corto']}", desc, cuerpo, pref, activa="casos")


def cv(d):
    p, v = d["persona"], d["cv"]
    exp = "".join(f"""<article class="item-exp"><h3 class="empresa">{e(emp)}</h3><span class="periodo">{e(per)}</span><p class="rol">{e(rol)}</p><ul>{''.join(f'<li>{e(b)}</li>' for b in logros)}</ul></article>"""
                  for emp, per, rol, logros in v["experiencia"])
    form = "".join(f"<li><strong>{e(t)}</strong><span class='body-sm secundario'>{e(det)}</span></li>" for t, det in v["formacion"])
    cuerpo = f"""<div class="contenido lectura">
<div class="cv-acciones"><button class="boton contorno" type="button" data-imprimir data-ev="cv_print">Imprimir / Guardar PDF</button></div>
<header class="cv-encabezado">
  <h1 class="h1">{e(p['nombre'])}</h1>
  <p class="secundario">{e(p['rol'])}</p>
  <p class="datos">{e(p['ubicacion'])} · <a href="mailto:{e(p['email'])}" data-ev="contact_click" data-channel="email">{e(p['email'])}</a> · <a href="{e(p['linkedin'])}" target="_blank" rel="noopener" data-ev="contact_click" data-channel="linkedin">LinkedIn<span class="sr"> (abre en una pestaña nueva)</span></a></p>
</header>
<section class="seccion"><h2 class="h3">Perfil</h2><p>{e(v['perfil'])}</p></section>
<section class="seccion"><h2 class="h3">Experiencia</h2><div class="experiencia">{exp}</div></section>
<section class="seccion"><h2 class="h3">Competencias</h2><p>{e(' · '.join(v['competencias']))}</p></section>
<section class="seccion"><h2 class="h3">Herramientas</h2><p>{e(' · '.join(v['herramientas']))}</p></section>
<section class="seccion"><h2 class="h3">Formación</h2><ul class="formacion">{form}</ul></section>
</div>"""
    return pagina(d, f"CV · {p['nombre']}", f"CV de {p['nombre']}, {p['rol']}.", cuerpo, "../", activa="cv", en_cv=True)


def no_existe(d):
    cuerpo = f"""<div class="contenido no-existe">
  <h1 class="h3">Esta página no existe.</h1>
  <div class="acciones"><a class="boton primario" href="{BASE_404}">Volver al inicio</a><a class="boton contorno" href="{BASE_404}#casos">Ver casos</a></div>
</div>"""
    return pagina(d, "Página no encontrada", "Esta página no existe.", cuerpo, BASE_404)


FAVICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#4f46e5"/><text x="16" y="21" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="13" font-weight="800" fill="#ffffff">SG</text></svg>'


def main():
    d = json.loads((RAIZ / "datos" / "sitio.json").read_text(encoding="utf-8"))
    validar(d)
    if SALIDA.exists():
        shutil.rmtree(SALIDA)
    shutil.copytree(RAIZ / "fuente", SALIDA)
    (SALIDA / ".nojekyll").write_text("")
    (SALIDA / "favicon.svg").write_text(FAVICON, encoding="utf-8")
    (SALIDA / "index.html").write_text(inicio(d), encoding="utf-8")
    for c in d["casos"]:
        dst = SALIDA / "casos" / c["id"]
        dst.mkdir(parents=True)
        (dst / "index.html").write_text(ficha(d, c), encoding="utf-8")
    (SALIDA / "cv").mkdir()
    (SALIDA / "cv" / "index.html").write_text(cv(d), encoding="utf-8")
    (SALIDA / "404.html").write_text(no_existe(d), encoding="utf-8")
    print(f"Sitio generado en {SALIDA} ({len(d['casos']) + 3} páginas).")


if __name__ == "__main__":
    main()
