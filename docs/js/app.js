(function () {
  "use strict";

  var PROYECTOS = window.PROYECTOS || [];
  var ORDEN = window.ORDEN_CASOS || PROYECTOS.map(function (p) { return p.id; });
  var CATEGORIAS = window.CATEGORIAS || {};
  var byId = {};
  PROYECTOS.forEach(function (p) { byId[p.id] = p; });

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var ANIM_MS = 250;

  var BADGE_CORTO = {
    proyeccion: "Proyección",
    medido: "Resultado medido",
    validacion: "Validado con usuarios",
    diagnostico: "Diagnóstico",
    piloto: "Modelo y piloto",
    aprendizaje: "Aprendizaje de método",
    entregable: "Entregable publicado"
  };

  var TITULO_RESULTADOS = {
    proyeccion: "Resultados y proyecciones",
    aprendizaje: "Resultados y aprendizajes con IA",
    entregable: "Resultados y aprendizajes con IA"
  };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function badge(tipo, texto) {
    return '<span class="badge badge--' + esc(tipo) + '">' + esc(texto || BADGE_CORTO[tipo] || "") + "</span>";
  }

  function kpiItems(kpis) {
    return kpis.map(function (k) {
      return '<li><span class="kpi__value">' + esc(k.valor) + '</span><span class="kpi__text">' + esc(k.texto) + "</span></li>";
    }).join("");
  }

  function caseButton(p) {
    return '<button type="button" class="card__link" data-case="' + esc(p.id) + '" aria-haspopup="dialog">' +
      'Ir al caso<span class="visually-hidden">: ' + esc(p.titulo) + '</span> <span class="card__arrow" aria-hidden="true">→</span></button>';
  }

  /* ---------- Tema ---------- */
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");

  function syncToggle() {
    var dark = root.getAttribute("data-theme") === "dark";
    toggle.setAttribute("aria-label", dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
  }

  function storedTheme() {
    try { return localStorage.getItem("theme"); } catch (e) { return null; }
  }

  toggle.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    syncToggle();
  });

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (e) {
    if (!storedTheme()) {
      root.setAttribute("data-theme", e.matches ? "dark" : "light");
      syncToggle();
    }
  });
  syncToggle();

  /* ---------- Render de tarjetas ---------- */
  var featuredEl = document.getElementById("featured-list");
  var gridEl = document.getElementById("grid-list");

  var destacados = ORDEN.map(function (id) { return byId[id]; }).filter(function (p) { return p && p.destacado; });
  var resto = ORDEN.map(function (id) { return byId[id]; }).filter(function (p) { return p && !p.destacado; });

  featuredEl.innerHTML = destacados.map(function (p) {
    return '<article class="card card--featured" aria-labelledby="t-' + esc(p.id) + '">' +
      '<div class="card__top"><p class="card__meta">' + esc(p.empresa) + " · " + esc(p.periodo) + "</p>" + badge(p.impacto.tipo) + "</div>" +
      '<h3 class="card__title" id="t-' + esc(p.id) + '">' + esc(p.titulo) + "</h3>" +
      '<p class="card__summary">' + esc(p.resumen) + "</p>" +
      '<ul class="kpis">' + kpiItems(p.impacto.kpis) + "</ul>" +
      caseButton(p) +
      "</article>";
  }).join("");

  gridEl.innerHTML = resto.map(function (p) {
    var k = p.impacto.kpis[0];
    return '<li data-cat="' + esc(p.categoria) + '">' +
      '<article class="card card--compact" aria-labelledby="t-' + esc(p.id) + '">' +
      '<div class="card__top"><p class="card__meta">' + esc(CATEGORIAS[p.categoria] || "") + " · " + esc(p.periodo) + "</p>" + badge(p.impacto.tipo) + "</div>" +
      '<h3 class="card__title" id="t-' + esc(p.id) + '">' + esc(p.titulo) + "</h3>" +
      '<p class="card__summary">' + esc(p.resumen) + "</p>" +
      '<p class="card__kpi"><span class="kpi__value">' + esc(k.valor) + '</span><span class="kpi__text">' + esc(k.texto) + "</span></p>" +
      caseButton(p) +
      "</article></li>";
  }).join("");

  /* ---------- Filtros ---------- */
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip[data-filter]"));
  var statusEl = document.getElementById("filter-status");

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var f = chip.getAttribute("data-filter");
      chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
      var visibles = 0;
      Array.prototype.forEach.call(gridEl.children, function (li) {
        var show = f === "todos" || li.getAttribute("data-cat") === f;
        li.hidden = !show;
        li.classList.remove("is-entering");
        if (show) {
          visibles++;
          void li.offsetWidth; // reinicia la animación
          li.classList.add("is-entering");
        }
      });
      statusEl.textContent = "Mostrando " + visibles + (visibles === 1 ? " proyecto" : " proyectos") +
        (f === "todos" ? "" : " de " + chip.textContent.trim());
    });
  });

  /* ---------- Modal de caso ---------- */
  var dialog = document.getElementById("case-dialog");
  var elMeta = document.getElementById("case-meta");
  var elTitle = document.getElementById("case-title");
  var elSub = document.getElementById("case-subtitle");
  var elBody = document.getElementById("case-body");
  var elCount = document.getElementById("case-count");
  var btnClose = document.getElementById("case-close");
  var btnPrev = document.getElementById("case-prev");
  var btnNext = document.getElementById("case-next");
  var elPrevName = document.getElementById("case-prev-name");
  var elNextName = document.getElementById("case-next-name");

  var currentId = null;
  var closing = false;

  function neighbor(id, step) {
    var i = ORDEN.indexOf(id);
    return ORDEN[(i + step + ORDEN.length) % ORDEN.length];
  }

  function renderCase(p) {
    elMeta.textContent = p.empresa + " · " + p.canal + " · " + p.periodo;
    elTitle.textContent = p.titulo;
    elSub.textContent = p.subtitulo;

    elBody.innerHTML =
      '<section class="impact" aria-labelledby="s-impacto">' +
        '<h3 id="s-impacto">Impacto principal</h3>' +
        badge(p.impacto.tipo, p.impacto.etiqueta) +
        '<ul class="kpis">' + kpiItems(p.impacto.kpis) + "</ul>" +
      "</section>" +
      '<section aria-labelledby="s-contexto"><h3 id="s-contexto">Contexto y problema</h3>' + p.contexto + "</section>" +
      '<section aria-labelledby="s-metodo"><h3 id="s-metodo">Metodología</h3>' + p.metodologia + "</section>" +
      '<section aria-labelledby="s-rol"><h3 id="s-rol">Mi rol y qué hice</h3>' + p.rol + "</section>" +
      '<section aria-labelledby="s-result"><h3 id="s-result">' + esc(TITULO_RESULTADOS[p.impacto.tipo] || "Resultados") + "</h3>" + p.resultados + "</section>" +
      '<section aria-labelledby="s-tools"><h3 id="s-tools">Herramientas</h3><ul class="tags">' +
        p.herramientas.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") +
      "</ul></section>" +
      (p.enlaces && p.enlaces.length
        ? '<section aria-labelledby="s-links"><h3 id="s-links">Enlaces</h3><div class="case__links">' +
          p.enlaces.map(function (l) {
            return '<a class="btn btn--ghost" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.texto) +
              '<span class="visually-hidden"> (se abre en una pestaña nueva)</span> <span aria-hidden="true">↗</span></a>';
          }).join("") +
          "</div></section>"
        : "");

    var prev = byId[neighbor(p.id, -1)];
    var next = byId[neighbor(p.id, 1)];
    elPrevName.textContent = prev.titulo;
    elNextName.textContent = next.titulo;
    btnPrev.setAttribute("aria-label", "Caso anterior: " + prev.titulo);
    btnNext.setAttribute("aria-label", "Caso siguiente: " + next.titulo);
    elCount.textContent = (ORDEN.indexOf(p.id) + 1) + " de " + ORDEN.length;
    elBody.scrollTop = 0;
  }

  function setHash(id, mode) {
    var url = location.pathname + location.search + (id ? "#caso/" + id : "");
    if (mode === "push") history.pushState({ caso: id }, "", url);
    else history.replaceState(id ? { caso: id } : null, "", url);
  }

  function openCase(id, opts) {
    var p = byId[id];
    if (!p) return;
    opts = opts || {};

    if (dialog.open && !closing) {
      // Cambio de caso dentro del modal
      renderCase(p);
      elBody.classList.remove("is-swapping");
      void elBody.offsetWidth;
      elBody.classList.add("is-swapping");
      currentId = id;
      if (opts.hash) setHash(id, opts.hash);
      return;
    }

    closing = false;
    renderCase(p);
    currentId = id;
    if (opts.hash) setHash(id, opts.hash);
    root.classList.add("modal-open");
    dialog.showModal();
    btnClose.focus();
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { dialog.classList.add("is-open"); });
    });
  }

  function closeCase(opts) {
    if (!dialog.open || closing) return;
    opts = opts || {};
    closing = true;
    dialog.classList.remove("is-open");
    if (opts.updateHash !== false && location.hash.indexOf("#caso/") === 0) setHash(null, "replace");

    var lastId = currentId;
    window.setTimeout(function () {
      dialog.close();
      root.classList.remove("modal-open");
      closing = false;
      currentId = null;
      // Devuelve el foco a la tarjeta del último caso visto
      var trigger = document.querySelector('.card__link[data-case="' + lastId + '"]');
      if (trigger) {
        var li = trigger.closest("li[hidden]");
        if (!li) trigger.focus({ preventScroll: false });
      }
    }, reduceMotion.matches ? 0 : ANIM_MS);
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest(".card__link[data-case]");
    if (t) openCase(t.getAttribute("data-case"), { hash: "push" });
  });

  btnClose.addEventListener("click", function () { closeCase(); });
  btnPrev.addEventListener("click", function () { openCase(neighbor(currentId, -1), { hash: "replace" }); });
  btnNext.addEventListener("click", function () { openCase(neighbor(currentId, 1), { hash: "replace" }); });

  dialog.addEventListener("cancel", function (e) {
    e.preventDefault();
    closeCase();
  });

  dialog.addEventListener("click", function (e) {
    if (e.target === dialog) closeCase();
  });

  dialog.addEventListener("keydown", function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); btnPrev.click(); btnPrev.focus(); }
    if (e.key === "ArrowRight") { e.preventDefault(); btnNext.click(); btnNext.focus(); }
  });

  function route() {
    var m = location.hash.match(/^#caso\/([\w-]+)$/);
    if (m && byId[m[1]]) openCase(m[1]);
    else closeCase({ updateHash: false });
  }
  window.addEventListener("popstate", route);
  route();

  /* ---------- CV ---------- */
  document.getElementById("print-cv").addEventListener("click", function () { window.print(); });
})();
