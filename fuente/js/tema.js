/* Interruptor de tema (D-15, RN-43). Sin analítica (RN-32).
   Orden: elección guardada > tema del sistema > claro. Sin JS el sitio sigue el tema del sistema por CSS. */
(function () {
  var raiz = document.documentElement;
  var boton = document.querySelector('.tema');
  if (!boton) return;
  var sistemaOscuro = window.matchMedia('(prefers-color-scheme: dark)');

  function activo() {
    var elegido = raiz.getAttribute('data-theme');
    if (elegido === 'dark') return 'oscuro';
    if (elegido === 'light') return 'claro';
    return sistemaOscuro.matches ? 'oscuro' : 'claro';
  }
  function pintar() {
    var t = activo();
    raiz.setAttribute('data-tema-activo', t);
    boton.setAttribute('aria-label', t === 'oscuro' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
  }
  boton.addEventListener('click', function () {
    var nuevo = activo() === 'oscuro' ? 'light' : 'dark';
    raiz.setAttribute('data-theme', nuevo);
    try { localStorage.setItem('tema', nuevo); } catch (e) {}
    pintar();
  });
  sistemaOscuro.addEventListener('change', pintar);
  pintar();
})();

/* Botón "Imprimir / Guardar PDF" del CV (RN-30). Sin JS el botón no se muestra; se puede imprimir desde el navegador. */
(function () {
  var b = document.querySelector('[data-imprimir]');
  if (b) b.addEventListener('click', function () { window.print(); });
})();
