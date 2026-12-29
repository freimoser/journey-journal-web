// Videoschleifen: laden und laufen erst, wenn sie zu sehen sind; jede hat einen Pause-Knopf.
// Ohne JavaScript bleiben die normalen Bedienelemente des Browsers stehen.
(() => {
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const zeichen = { an: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>', aus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>' };
  const sicht = new IntersectionObserver((alle) => alle.forEach(({ target: v, isIntersecting }) => {
    if (!isIntersecting) v.pause();
    else if (v.dataset.will === '1') v.play().catch(() => {});
  }), { threshold: 0.35 });
  document.querySelectorAll('.clip video').forEach((v) => {
    v.controls = false;
    v.dataset.will = ruhig ? '0' : '1';
    const b = document.createElement('button');
    b.type = 'button';
    const zeige = () => {
      const an = !v.paused;
      b.innerHTML = an ? zeichen.an : zeichen.aus;
      b.setAttribute('aria-label', an ? 'Video anhalten' : 'Video abspielen');
    };
    b.addEventListener('click', () => {
      v.dataset.will = v.paused ? '1' : '0';
      if (v.paused) v.play().catch(() => {}); else v.pause();
    });
    v.addEventListener('play', zeige);
    v.addEventListener('pause', zeige);
    zeige();
    v.after(b);
    sicht.observe(v);
  });
})();
