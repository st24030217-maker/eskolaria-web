import { quieto } from './movimiento';
/* Comportamiento general de las páginas: aparición al hacer scroll, encabezado,
   barra de progreso, línea del día, botones magnéticos y tarjetas con inclinación 3D.
   Devuelve una función que lo apaga todo (para el desmontaje de React). */
export function initSite() {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const reduce = quieto();
  const fine = matchMedia('(pointer: fine)').matches;
  const off = [];

  /* Aparición al entrar en pantalla (lo que no maneja scrollFx) */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.rv, .kicker').forEach(el => io.observe(el));
  off.push(() => io.disconnect());

  /* Las animaciones que se repiten solo corren en la sección que está en pantalla: fuera de ella
     se pausan (.fuera en main.css) y no le roban cuadros al scroll. */
  const vistas = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('fuera', !e.isIntersecting)), { rootMargin: '200px 0px' });
  $$('main > section, main > div').forEach(s => vistas.observe(s));
  off.push(() => vistas.disconnect());

  /* Línea del día: resalta el momento actual */
  const slots = $$('.slot');
  const DAY = [[6, 8], [8, 11], [11, 13], [13, 15], [15, 18], [18, 21], [21, 24]];
  let lastIdx = -2;
  const tick = () => {
    let h = new Date().getHours(); if (h < 6) h += 24;
    const i = DAY.findIndex(([a, b]) => h >= a && h < b);
    if (i !== lastIdx) { lastIdx = i; slots.forEach((s, k) => s.classList.toggle('live', k === i)); }
  };
  if (slots.length) { tick(); const t = setInterval(tick, 60000); off.push(() => clearInterval(t)); }

  if (!reduce) {
    const hdr = $('#hdr'), bar = $('#progress'), ghost = $('#ghost'), rail = $('#rail'), tl = $('#timeline'), pay = $('#pagos');
    let lastY = scrollY, raf = 0, recorrido = 0, prevVh = 0, primera = true;
    const frame = () => {
      const y = scrollY, vh = innerHeight, dy = y - lastY; lastY = y;
      /* sin scroll no hay nada que mover: no se toca la página */
      if (!dy && vh === prevVh && !primera) { raf = requestAnimationFrame(frame); return; }
      prevVh = vh; primera = false;
      if (hdr) {
        hdr.classList.toggle('solid', y > 40);
        // Se esconde al bajar y solo vuelve al subir de verdad (80 px seguidos).
        // Se acumula el recorrido en una dirección para que un scroll lento
        // (pocos px por cuadro) no lo haga aparecer y desaparecer.
        if (y < 400) { recorrido = 0; hdr.classList.remove('hide'); }
        else if (dy) {
          recorrido = (dy > 0) === (recorrido > 0) ? recorrido + dy : dy;
          if (recorrido > 30) hdr.classList.add('hide');
          else if (recorrido < -80) hdr.classList.remove('hide');
        }
      }
      if (bar) bar.style.transform = `scaleX(${y / Math.max(1, document.documentElement.scrollHeight - vh)})`;
      if (tl && rail) {
        const tr = tl.getBoundingClientRect(), mark = vh * .6;
        rail.style.transform = `scaleY(${Math.min(1, Math.max(0, (mark - tr.top) / tr.height))})`;
        slots.forEach(s => s.classList.toggle('on', s.getBoundingClientRect().top + 40 < mark));
      }
      const pr = pay && ghost ? pay.getBoundingClientRect() : null;
      if (pr && pr.bottom > 0 && pr.top < vh) {
        const p = (vh - pr.top) / (vh + pr.height);
        ghost.style.transform = `translate(${(.2 - p) * 60}vw, -50%)`;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    off.push(() => cancelAnimationFrame(raf));

    if (fine) {
      const on = (el, type, fn) => { el.addEventListener(type, fn); off.push(() => el.removeEventListener(type, fn)); };
      /* Inclinación 3D con brillo en tarjetas */
      $$('.tilt').forEach(c => {
        on(c, 'mousemove', e => {
          const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          c.style.transform = `rotateX(${(.5 - py) * 8}deg) rotateY(${(px - .5) * 10}deg) translateY(-6px)`;
          c.style.setProperty('--mx', px * 100 + '%'); c.style.setProperty('--my', py * 100 + '%');
        });
        on(c, 'mouseleave', () => { c.style.transform = ''; });
      });
      /* Mockup de la app (AppMovil.jsx): el teléfono se inclina hacia el cursor en toda la sección */
      const palm = $('.palm'), appm = $('.appm-in');
      if (palm && appm) {
        on(palm, 'mousemove', e => {
          const r = appm.getBoundingClientRect();
          const ax = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (r.width * .9)));
          const ay = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / (r.height * .7)));
          appm.style.setProperty('--ax', ax.toFixed(3)); appm.style.setProperty('--ay', ay.toFixed(3));
        });
        on(palm, 'mouseleave', () => { appm.style.setProperty('--ax', 0); appm.style.setProperty('--ay', 0); });
      }
      /* Botones magnéticos */
      $$('.mag').forEach(b => {
        on(b, 'mousemove', e => {
          const r = b.getBoundingClientRect();
          b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px, ${(e.clientY - r.top - r.height / 2) * .35}px)`;
        });
        on(b, 'mouseleave', () => { b.style.transform = ''; });
        b.style.transition = 'background .2s, color .2s, border-color .2s, transform .35s cubic-bezier(.2,.8,.2,1)';
      });
    }
  }

  return () => off.forEach(f => f());
}
