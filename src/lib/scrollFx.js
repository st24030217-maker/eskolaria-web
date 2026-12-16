/* Animaciones ligadas al scroll.
   Cada registro es [selector, efecto, retraso, tramo]: efecto y retraso pueden ser funciones del índice.
   Los efectos (fx-rise, fx-l, fx-r, ...) están en el CSS y leen la variable --p (0 → 1). */

/* Cada bloque empieza a aparecer al asomarse por abajo y termina cuando su borde superior
   llega a la zona de lectura (~55% de la pantalla). Así lo que lees ya está completo. */
const RANGE = .55;
const ease = t => 1 - Math.pow(1 - t, 3);
const clamp = t => Math.max(0, Math.min(1, t));

export function initScrollFx(registros) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const $$ = s => [...document.querySelectorAll(s)];
  const items = [];
  for (const [sel, efecto, retraso = 0, tramo = .75] of registros) {
    $$(sel).forEach((el, i) => {
      el.classList.remove('rv', 'mask', 'in', 'd1', 'd2', 'd3');
      el.classList.add('fx', 'fx-' + (typeof efecto === 'function' ? efecto(i) : efecto));
      items.push({ el, d: typeof retraso === 'function' ? retraso(i) : retraso, span: tramo });
    });
  }

  /* cifras: el número cuenta conforme entra */
  const counts = $$('.count b').map(b => ({ el: b.closest('.count'), node: b.firstChild, n: parseInt(b.firstChild.nodeValue, 10) }));
  /* sellos de los tickets: se encienden por posición, no por tiempo */
  const tickets = $$('.ticket');
  tickets.forEach(t => t.classList.remove('rv', 'in', 'd1', 'd2'));
  const hero = document.querySelector('.hero'), mega = document.querySelector('.mega'), pay = document.querySelector('.pay');
  const mvz = document.querySelector('.mvz');

  /* Posición real de cada bloque en la página, sin contar su propia animación
     (getBoundingClientRect incluye translate/scale y retrasaría la aparición). */
  const absTop = el => { let t = 0; for (let n = el; n; n = n.offsetParent) t += n.offsetTop; return t; };
  let settled = false;
  const measure = () => { items.forEach(it => { it.top = absTop(it.el); it.h = it.el.offsetHeight; }); settled = false; };
  measure();
  const ro = new ResizeObserver(measure);
  ro.observe(document.body);
  addEventListener('load', measure);

  /* la inercia depende del tiempo, no de los fps: se siente igual en 60 Hz, 120 Hz o un celular lento */
  let k = .13, last = performance.now();
  const glide = (cur, target) => Math.abs(target - cur) < .0004 ? target : cur + (target - cur) * k;
  const setVar = (el, name, v) => { if (el['_' + name] !== v) { el['_' + name] = v; el.style.setProperty(name, v); } };
  let hCur = 0, mCur = 0, qCur = 0, prevY = -1, prevVh = 0, raf = 0;

  function frame(now = performance.now()) {
    k = 1 - Math.pow(1 - .13, Math.min(now - last, 250) / 16.67); last = now;
    const vh = innerHeight, sy = scrollY;
    /* sin scroll y con todo en su lugar no hay nada que calcular: ahorra batería */
    if (settled && sy === prevY && vh === prevVh) { raf = requestAnimationFrame(frame); return; }
    prevY = sy; prevVh = vh;
    let moving = false;
    const atEnd = sy + vh >= document.documentElement.scrollHeight - 4;
    for (const it of items) {
      const top = it.top - sy, bottom = it.top + it.h - sy;
      let target;
      if (top > vh * 1.4) target = 0;
      else if (bottom < -vh * .4 || (atEnd && top < vh)) target = 1;
      else target = ease(clamp(((vh - top) / vh - it.d * .5) / (it.span * RANGE)));
      const cur = it.cur === undefined ? target : glide(it.cur, target);
      if (cur !== it.cur) { it.cur = cur; moving = true; it.el.style.setProperty('--p', cur.toFixed(4)); }
    }
    if (hero) {
      const h = glide(hCur, clamp(sy / (vh * .9)));
      if (h !== hCur) { hCur = h; moving = true; }
      setVar(hero, '--h', hCur.toFixed(4));
    }
    if (mega) {
      const r = mega.getBoundingClientRect(), m = glide(mCur, clamp(-r.top / (r.height - vh)));
      if (m !== mCur) { mCur = m; moving = true; }
      setVar(mega, '--m', m.toFixed(4)); setVar(mega, '--mz', (1 + m * m * m * 28).toFixed(3));
    }
    /* misión: mismo bloque fijo que .mega, su avance va en --q */
    if (mvz) {
      const r = mvz.getBoundingClientRect(), q = glide(qCur, clamp(-r.top / (r.height - vh)));
      if (q !== qCur) { qCur = q; moving = true; }
      setVar(mvz, '--q', q.toFixed(4));
    }
    if (pay) {
      const r = pay.getBoundingClientRect();
      pay.style.backgroundPosition = `center ${50 + ((vh - r.top) / (vh + r.height) - .5) * -60}%`;
    }
    for (const t of tickets) {
      const top = t.getBoundingClientRect().top;
      if (top < vh * .72) t.classList.add('in');
      else if (top > vh * .85) t.classList.remove('in');
    }
    for (const c of counts) {
      const v = String(Math.round(c.n * (parseFloat(c.el.style.getPropertyValue('--p')) || 0)));
      if (c.node.nodeValue !== v) c.node.nodeValue = v;
    }
    /* si algo sigue deslizándose, se vuelve a calcular el próximo cuadro */
    settled = !moving;
    if (moving) prevY = -1;
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    removeEventListener('load', measure);
  };
}
