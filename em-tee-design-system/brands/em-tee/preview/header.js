// The header logo plays once per visit: the hyphen rises and becomes the crossbar of the t.
// These are the rise and join steps of the logo motion in preview.js, with the same timing and curve,
// so the last frame is the real wordmark. Skipped when the reader asks for less motion.
(() => {
  const svg = document.querySelector('.home svg, .site-logo svg');
  if (!svg || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  try {
    if (sessionStorage.getItem('em-tee-logo')) return;
    sessionStorage.setItem('em-tee-logo', '1');
  } catch { return; }
  const word = svg.querySelector('path'), d = word && word.getAttribute('d');
  const t = d ? d.indexOf('M209 75') : -1;
  if (t < 0) return;
  const ns = 'http://www.w3.org/2000/svg', make = (tag, at) => {
    const e = document.createElementNS(ns, tag);
    for (const k in at) e.setAttribute(k, at[k]);
    return e;
  };
  const bar = make('rect', { height: 11.4 });
  svg.replaceChildren(
    make('path', { d: d.slice(0, t) }),
    make('rect', { x: 209, y: 0, width: 15.9, height: 75 }),
    make('rect', { x: 200.6, y: 15, width: 34, height: 11.4 }),
    bar,
    make('path', { d: d.slice(d.indexOf('Z', t) + 1) }),
  );
  const bez = (a, b, c, e) => p => {
    if (p <= 0) return 0;
    if (p >= 1) return 1;
    let l = 0, h = 1, u = p;
    for (let i = 0; i < 24; i++) { const x = 3 * u * (1 - u) ** 2 * a + 3 * u * u * (1 - u) * c + u ** 3; x < p ? l = u : h = u; u = (l + h) / 2; }
    return 3 * u * (1 - u) ** 2 * b + 3 * u * u * (1 - u) * e + u ** 3;
  };
  const run = bez(.45, 0, .2, 1), at = (T, a, b) => run((T - a) / (b - a)), mix = (a, b, p) => a + (b - a) * p, END = 860;
  const draw = T => {
    const rise = at(T, 60, 560), join = at(T, 300, END), x = mix(168, 164.1, join);
    bar.setAttribute('x', x);
    bar.setAttribute('y', mix(38.3, 15, rise));
    bar.setAttribute('width', mix(188, 216.95, join) - x);
  };
  draw(0);
  let start;
  const tick = now => {
    start ??= now;
    const T = Math.min(now - start, END);
    draw(T);
    if (T < END) requestAnimationFrame(tick);
    else svg.replaceChildren(word);
  };
  setTimeout(() => requestAnimationFrame(tick), 300);
})();
