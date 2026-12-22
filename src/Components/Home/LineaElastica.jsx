import { quieto } from '../../lib/movimiento';
import { useEffect, useRef } from 'react';

/* Línea elástica (inspirada en Elastic Line de Fancy Components, hecha aquí sin dependencias).
   Una línea horizontal que se dibuja al aparecer. Si el cursor (o el dedo) pasa a menos de AGARRA px
   la "atrapa": la línea se curva siguiendo al cursor (curva cuadrática que pasa por él). Al alejarse
   más de SUELTA px la suelta y regresa con un resorte que rebota, como una liga.
   Al hacer scroll la línea se queda un poco atrás, como si tuviera peso: se curva hacia donde
   viene la página y, al dejar de bajar, rebota y se queda quieta.
   El resorte va por tiempo (no por cuadros), así se ve igual en 60 Hz o 144 Hz.
   Con "reducir movimiento" queda una línea fija. Estilos en main.css (.linea-el). */
const AGARRA = 8;        // px del cursor a la línea para atraparla
const SUELTA = 90;       // px de distancia para soltarla
const RIGIDEZ = 300;     // resorte: más alto = regresa más rápido
const AMORTIGUA = 6;     // más bajo = rebota más veces
const EMPUJE = 7;        // al hacer scroll: cuánto se curva por cada px que se mueve la página
const MAX_SCROLL = 70;   // lo más que se curva por el scroll (px del punto de control)

export default function LineaElastica({ className = '' }) {
  const caja = useRef(null);
  const trazo = useRef(null);

  useEffect(() => {
    const el = caja.current, path = trazo.current;
    let w = el.offsetWidth, h = el.offsetHeight;
    const reposo = () => ({ x: w / 2, y: h / 2 });
    let c = reposo(), v = { x: 0, y: 0 };     // punto de control de la curva y su velocidad
    let atrapada = false, raf = 0, antes = 0;
    let ultimoY = scrollY, empujada = false;   // empujada: la mueve el scroll (y no el cursor)

    const dibuja = () => path.setAttribute('d', `M0 ${h / 2} Q${c.x.toFixed(2)} ${c.y.toFixed(2)} ${w} ${h / 2}`);
    const ro = new ResizeObserver(() => { w = el.offsetWidth; h = el.offsetHeight; if (!atrapada) c = reposo(); dibuja(); });
    ro.observe(el);
    dibuja();

    // la línea se dibuja de izquierda a derecha la primera vez que se ve
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('visible'); io.disconnect(); }
    }, { threshold: 1 });
    io.observe(el);

    if (quieto()) return () => { ro.disconnect(); io.disconnect(); };

    // resorte amortiguado hacia el reposo (Euler semi-implícito en pasos de 4 ms)
    const resorte = t => {
      let dt = Math.min((t - antes) / 1000, .05); antes = t;
      const r = reposo();
      while (dt > 0) {
        const paso = Math.min(dt, .004); dt -= paso;
        v.x += (-RIGIDEZ * (c.x - r.x) - AMORTIGUA * v.x) * paso;
        v.y += (-RIGIDEZ * (c.y - r.y) - AMORTIGUA * v.y) * paso;
        c.x += v.x * paso; c.y += v.y * paso;
      }
      // lo que viene del scroll no la estira de más
      if (empujada && Math.abs(c.y - r.y) > MAX_SCROLL && Math.sign(v.y) === Math.sign(c.y - r.y)) {
        c.y = r.y + Math.sign(c.y - r.y) * MAX_SCROLL; v.y = 0;
      }
      dibuja();
      const quieta = Math.abs(c.y - r.y) < .05 && Math.abs(v.y) < .05 && Math.abs(c.x - r.x) < .05;
      if (quieta) { c = r; v = { x: 0, y: 0 }; dibuja(); raf = 0; empujada = false; }
      else raf = requestAnimationFrame(resorte);
    };

    const arranca = () => { if (!raf) { antes = performance.now(); raf = requestAnimationFrame(resorte); } };

    // scroll: la página se mueve y la línea se queda atrás (solo si está en pantalla y nadie la agarra)
    const alScroll = () => {
      const dy = scrollY - ultimoY; ultimoY = scrollY;
      if (atrapada || !dy) return;
      const b = el.getBoundingClientRect();
      if (b.bottom < 0 || b.top > innerHeight) return;
      empujada = true;
      v.y += Math.max(-60, Math.min(60, dy)) * EMPUJE;
      arranca();
    };

    const mueve = e => {
      const b = el.getBoundingClientRect();
      const x = e.clientX - b.left, y = e.clientY - b.top, d = y - h / 2;
      const dentro = x >= 0 && x <= w;
      if (!atrapada) {
        if (!dentro || Math.abs(d) > AGARRA) return;
        atrapada = true; empujada = false;
        cancelAnimationFrame(raf); raf = 0; v = { x: 0, y: 0 };
      }
      if (!dentro || Math.abs(d) > SUELTA) {
        atrapada = false;                       // la suelta: rebota hasta quedar recta
        arranca();
        return;
      }
      // control para que la curva pase justo por el cursor (en t = .5)
      c = { x: 2 * x - w / 2, y: h / 2 + 2 * d };
      dibuja();
    };

    addEventListener('pointermove', mueve, { passive: true });
    addEventListener('scroll', alScroll, { passive: true });
    return () => {
      removeEventListener('pointermove', mueve); removeEventListener('scroll', alScroll);
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
    };
  }, []);

  return (
    <div className={'linea-el ' + className} ref={caja} aria-hidden="true">
      <svg><path ref={trazo} pathLength="1" /></svg>
    </div>
  );
}
