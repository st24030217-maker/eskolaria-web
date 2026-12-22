import { quieto } from './movimiento';
/* Animaciones de la página.
   Cada registro es [selector, efecto, retraso, tramo]: efecto y retraso pueden ser funciones del índice.
   Los efectos (fx-rise, fx-l, fx-r, ...) están en el CSS y leen la variable --p (0 → 1).
   Los bloques siguen al scroll con inercia: avanzan al bajar y regresan al subir. El retraso
   recorre su tramo hacia abajo (escalera) y el tramo alarga un poco el recorrido. */

/* El desvanecido del hero sí sigue al scroll; se mide en altos de pantalla, pero nunca sobre
   menos de PISO px, para que en laptops de pantalla baja no vaya a saltos. */
const PISO = 860;
/* inercia con la que el hero sigue al scroll (por cuadro de 60 Hz): más baja = más suave */
const INERCIA = .085;
/* inercia de las entradas de bloques, que siguen al scroll y regresan al subir */
const INERCIA_FX = .065;
/* "Una escuela. Un sistema.": pausa antes de empezar (MEGA_ENTRA si la página se acomoda sola),
   duración de la escena y cuánto se queda "Todo conectado." antes de pasar a la siguiente sección */
const MEGA_ESPERA = 500, MEGA_ENTRA = 900, MEGA_MS = 6000, MEGA_SALIDA = 1000;
/* salida suave (quart): arranca con decisión y se posa sin frenón */
const ease = t => 1 - Math.pow(1 - t, 4);
const clamp = t => Math.max(0, Math.min(1, t));

/* Entradas nativas: de dónde sale cada efecto (el final es el bloque en su lugar, como en el CSS).
   Corren con el navegador (Web Animations) en la tarjeta de video: el scroll no se traba.
   'window' y 'escribe', y los bloques que tienen piezas que leen --p (.count, .palm), siguen con
   --p cuadro a cuadro desde aquí. */
const DESDE = {
  /* siguiendo al scroll el bloque se ve a medio camino más tiempo: recorridos cortos y sin
     mucho giro, para que entre derecho y limpio en vez de verse "caído" */
  rise: { opacity: 0, translate: '0 120px', scale: '.92' },
  soft: { opacity: 0, translate: '0 70px' },
  l: { opacity: 0, translate: '-10vw 60px', rotate: '-3deg', scale: '.92' },
  r: { opacity: 0, translate: '10vw 60px', rotate: '3deg', scale: '.92' },
  flip: { opacity: 0, translate: '0 120px', rotate: 'x 22deg', scale: '.92' },
  pop: { opacity: 0, translate: '0 80px', rotate: '-3deg', scale: '.82' },
  fade: { opacity: 0 },
  slide: { opacity: 0, translate: '-60px 0' },
  wipe: { clipPath: 'inset(0 100% 0 0 round 100px)', translate: '-60px 0' },
};
const HASTA = { opacity: 1, translate: '0 0', scale: '1', rotate: '0deg', clipPath: 'inset(0 0% 0 0 round 100px)' };
const hasta = desde => Object.fromEntries(Object.keys(desde).map(k => [k, k === 'rotate' && desde.rotate.startsWith('x') ? 'x 0deg' : HASTA[k]]));
/* siguiendo al scroll va sin rebote: recorre parejo y se posa en su lugar, sin pasarse */
const SUAVE = 'cubic-bezier(.33,0,.25,1)';
const cuadros = desde => [{ ...desde, easing: SUAVE }, hasta(desde)];

export function initScrollFx(registros) {
  if (quieto()) return () => {};
  const $$ = s => [...document.querySelectorAll(s)];
  const items = [];
  for (const [sel, efecto, retraso = 0, tramo = .75] of registros) {
    $$(sel).forEach((el, i) => {
      el.classList.remove('rv', 'mask', 'in', 'd1', 'd2', 'd3');
      const nombre = typeof efecto === 'function' ? efecto(i) : efecto;
      el.classList.add('fx', 'fx-' + nombre);
      const it = { el, nombre, d: typeof retraso === 'function' ? retraso(i) : retraso, span: tramo };
      if (DESDE[nombre] && !el.matches('.count, .palm')) {
        // queda en pausa en su punto de salida hasta que se asome
        it.dur = 1000;
        it.anim = el.animate(cuadros(DESDE[nombre]), { duration: it.dur, fill: 'both' });
        it.anim.pause();
        it.anim.currentTime = 0;
      }
      items.push(it);
    });
  }

  /* cifras: el número cuenta conforme entra */
  const counts = $$('.count b').map(b => ({ el: b.closest('.count'), node: b.firstChild, n: parseInt(b.firstChild.nodeValue, 10) }));
  /* sellos de los tickets: se encienden por posición, no por tiempo */
  const tickets = $$('.ticket');
  tickets.forEach(t => t.classList.remove('rv', 'in', 'd1', 'd2'));
  const hero = document.querySelector('.hero'), mega = document.querySelector('.mega'), pay = document.querySelector('.pay');

  /* Posición real de cada bloque en la página, sin contar su propia animación
     (getBoundingClientRect incluye translate/scale y retrasaría la aparición). */
  const absTop = el => { let t = 0; for (let n = el; n; n = n.offsetParent) t += n.offsetTop; return t; };
  let settled = false;
  const measure = () => { items.forEach(it => { it.top = absTop(it.el); it.h = it.el.offsetHeight; }); settled = false; };
  measure();

  /* Motor nativo (ViewTimeline): el navegador mueve la entrada pegada al scroll en la tarjeta de
     video, sin pasar por este script en cada cuadro; así no se traba aunque la página esté ocupada.
     Mismo tramo que el de respaldo: empieza al asomar por abajo y termina arriba de media pantalla.
     Se queda con el respaldo (abajo, en frame) si el navegador no lo tiene, si el bloque vive dentro
     de un contenedor con su propio scroll (overflow hidden/auto: la línea de tiempo nunca avanzaría)
     o si está tan abajo que la página se acaba antes de completarlo. */
  if (typeof ViewTimeline !== 'undefined') {
    const raiz = document.documentElement, vh = innerHeight, maxY = raiz.scrollHeight - vh;
    const scrollPropio = el => {
      for (let n = el.parentElement; n && n !== document.body && n !== raiz; n = n.parentElement) {
        const o = getComputedStyle(n);
        if (/hidden|auto|scroll/.test(o.overflowX + o.overflowY)) return true;
      }
      return false;
    };
    for (const it of items) {
      if (!it.anim) continue;
      const fin = .68 + it.span * .08 + it.d * .3;   // en altos de pantalla desde que asoma
      if (it.top - vh + fin * vh > maxY - vh * .15 || scrollPropio(it.el)) continue;
      it.anim.cancel();
      // 'backwards': al terminar se suelta (el último cuadro es el bloque en su lugar) y el hover vuelve a funcionar
      it.anim = it.el.animate(cuadros(DESDE[it.nombre]), {
        fill: 'backwards', timeline: new ViewTimeline({ subject: it.el }),
        rangeStart: `cover ${(it.d * 30).toFixed(1)}vh`, rangeEnd: `cover ${(fin * 100).toFixed(1)}vh`,
      });
      it.nativo = true;
    }
  }

  const ro = new ResizeObserver(measure);
  ro.observe(document.body);
  addEventListener('load', measure);

  /* la inercia depende del tiempo, no de los fps: se siente igual en 60 Hz, 120 Hz o un celular lento */
  let k = INERCIA, last = performance.now();
  const glide = (cur, target) => Math.abs(target - cur) < .0004 ? target : cur + (target - cur) * k;
  /* las entradas siguen al scroll un poco más pegadas que el hero */
  let kFx = INERCIA_FX;
  const glideFx = (cur, target) => Math.abs(target - cur) < .0008 ? target : cur + (target - cur) * kFx;
  const setVar = (el, name, v) => { if (el['_' + name] !== v) { el['_' + name] = v; el.style.setProperty(name, v); } };
  let hCur = 0, mCur = -1, megaStart = 0, prevY = -1, prevVh = 0, raf = 0, lastSy = scrollY;
  /* mientras la escena guía la página, la rueda, el dedo y las teclas no la mueven */
  let megaGuia = false, bloqueo = false;
  const frena = e => { if (bloqueo) e.preventDefault(); };
  const TECLAS = [' ', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End'];
  const frenaTecla = e => { if (bloqueo && TECLAS.includes(e.key)) e.preventDefault(); };
  addEventListener('wheel', frena, { passive: false });
  addEventListener('touchmove', frena, { passive: false });
  addEventListener('keydown', frenaTecla);

  function frame(now = performance.now()) {
    const dt = Math.min(now - last, 250) / 16.67; last = now;
    k = 1 - Math.pow(1 - INERCIA, dt); kFx = 1 - Math.pow(1 - INERCIA_FX, dt);
    const vh = innerHeight, sy = scrollY, paso = Math.max(vh, PISO);
    /* sin scroll y con todo en su lugar no hay nada que calcular: ahorra batería */
    if (settled && sy === prevY && vh === prevVh) { raf = requestAnimationFrame(frame); return; }
    prevY = sy; prevVh = vh;
    const bajando = sy > lastSy; lastSy = sy;
    let moving = false;
    /* primero se LEE todo lo que mide la página y luego se ESCRIBE: leer después de escribir
       obliga al navegador a recalcular el diseño a media animación (eso trababa el scroll) */
    const megaR = mega && !megaStart ? mega.getBoundingClientRect() : null;
    const payR = pay ? pay.getBoundingClientRect() : null;
    const ticketTops = tickets.map(t => t.getBoundingClientRect().top);
    const maxY = document.documentElement.scrollHeight - vh;
    for (const it of items) {
      if (it.nativo) continue;   // lo mueve el navegador
      /* Sigue al scroll: empieza cuando el bloque asoma por abajo (95 % de la pantalla) y termina
         a media pantalla (45 %). El retraso recorre el tramo un poco hacia abajo, en escalera.
         Si la página se acaba antes, el tramo se acorta para terminar justo al final. */
      const corre = it.d * vh * .3;
      const ini = it.top - vh * 1.02 + corre; // 102 %: arranca justo cuando asoma
      const fin = Math.min(it.top - vh * (.32 - it.span * .08) + corre, maxY);
      const meta = fin <= ini ? (sy >= fin ? 1 : 0) : clamp((sy - ini) / (fin - ini));
      // la primera vez se coloca directo; luego se desliza con inercia (igual en 60 Hz o 120 Hz)
      const cur = it.cur === undefined ? meta : glideFx(it.cur, meta);
      if (cur !== meta) moving = true;
      if (it.anim) {
        if (cur === it.cur) continue;
        it.cur = cur;
        // completo se suelta: el bloque queda con su CSS normal (hover, etc.)
        if (cur >= 1) it.anim.cancel();
        else it.anim.currentTime = cur * it.dur;
        continue;
      }
      /* mientras se anima va en su propia capa (lo mueve la tarjeta de video, sin repintar) */
      const anima = cur > 0 && cur < 1;
      if (anima !== it.capa) { it.capa = anima; it.el.classList.toggle('fx-capa', anima); }
      if (cur !== it.cur) { it.cur = cur; it.el.style.setProperty('--p', ease(cur).toFixed(4)); }
    }
    if (hero) {
      const h = glide(hCur, clamp(sy / (paso * .9)));
      if (h !== hCur) { hCur = h; moving = true; }
      setVar(hero, '--h', hCur.toFixed(4));
    }
    /* "Una escuela. Un sistema." se reproduce sola (main.css, .mega-pin reparte los turnos con --m).
       Bajando, basta con que la sección se asome: la página se acomoda sola en ella, la escena
       corre MEGA_MS con el scroll en pausa y al terminar la página baja sola a la siguiente sección.
       Si se llega de otra forma (desde abajo, un enlace) solo se reproduce, sin mover la página. */
    if (mega) {
      if (!megaStart) {
        const r = megaR;
        if (bajando && r.top > 0 && r.top < vh * .85) {
          megaStart = now + MEGA_ENTRA; megaGuia = true; bloqueo = true;
          scrollTo({ top: absTop(mega), behavior: 'smooth' });
        } else if (r.top < vh * .3 && r.bottom > vh * .7) megaStart = now + MEGA_ESPERA;
      }
      const m = megaStart ? clamp((now - megaStart) / MEGA_MS) : 0;
      if (megaStart && m < 1) moving = true;
      if (m !== mCur) { mCur = m; setVar(mega, '--m', m.toFixed(4)); setVar(mega, '--mz', (1 + m * m * m * 28).toFixed(3)); }
      if (megaGuia) {
        moving = true;
        if (now > megaStart + MEGA_MS + MEGA_SALIDA) {
          megaGuia = false;
          const sig = mega.nextElementSibling;
          if (sig) scrollTo({ top: absTop(sig), behavior: 'smooth' });
          setTimeout(() => { bloqueo = false; }, 1000);
        }
      }
    }
    /* el fondo de pagos solo se mueve mientras está en pantalla */
    if (pay && payR.bottom > 0 && payR.top < vh) {
      const r = payR;
      pay.style.backgroundPosition = `center ${50 + ((vh - r.top) / (vh + r.height) - .5) * -60}%`;
    }
    for (const [i, t] of tickets.entries()) {
      const top = ticketTops[i];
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
    items.forEach(it => it.anim?.cancel());
    ro.disconnect();
    removeEventListener('load', measure);
    removeEventListener('wheel', frena);
    removeEventListener('touchmove', frena);
    removeEventListener('keydown', frenaTecla);
  };
}
