(() => {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  root.classList.add('uli-loading');
  const started = performance.now();
  let leaving = false;
  const fallback = setTimeout(finish, 6000);

  function reset() {
    root.classList.remove('uli-loading', 'uli-loaded');
  }

  function finish() {
    if (leaving) return;
    leaving = true;
    clearTimeout(fallback);
    setTimeout(() => {
      root.classList.add('uli-loaded');
      setTimeout(reset, reduced ? 0 : 780);
    }, reduced ? 0 : Math.max(0, 500 - (performance.now() - started)));
  }

  window.addEventListener('load', finish, { once: true });
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    clearTimeout(fallback);
    leaving = true;
    reset();
  });
})();
