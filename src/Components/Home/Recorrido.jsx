import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Celular from './Celular';
import Laptop from './Laptop';
import PantallaErp from './PantallaErp';
import Tableta from './Tableta';

// La librería de shaders pesa ~1 MB: el fondo de seda se carga aparte, después de la página.
const FondoSeda = lazy(() => import('./FondoSeda'));

/* Portada con recorrido (recorrido.css): un escenario fijo con la laptop, el iPad y el celular que
   cuenta la historia en capítulos: se reproduce sola al cargar y al final baja a la página. El cambio
   entre capítulos es una transición de duración fija, igual de suave con cualquier mouse o trackpad.
   Cada capítulo pone data-c en el escenario y el CSS acomoda los aparatos.
   Al cargar, la laptop llega cerrada (con el isotipo en la tapa) y la abre; el iPad y el celular
   entran volando desde los lados. */

/* palabras que suben una tras otra desde su máscara (.w de main.css) */
function Frase({ t, rojas = [], d = 0 }) {
  return t.split(' ').map((w, i, a) => (
    <span key={i}>
      <span className="w"><span className={rojas.includes(i) ? 'r' : undefined} style={{ '--i': i, '--d': d + 's' }}>{w}</span></span>
      {i < a.length - 1 && ' '}
    </span>
  ));
}

const CAPITULOS = [
  <>
    <h1 className="display hero-t" aria-label="Comunicación educativa a través de la tecnología.">
      <span className="w"><span style={{ '--i': 0, '--d': '.5s' }}>Comunicación</span></span><br />{' '}
      <span className="w"><span style={{ '--i': 1, '--d': '.5s' }}>educativa</span></span>{' '}
      <span className="w"><span className="ghost-k" style={{ '--i': 2, '--d': '.5s' }}><img src="/assets/isotipo.png" alt="" /></span></span><br />{' '}
      <span className="w"><span style={{ '--i': 3, '--d': '.5s' }}>a</span></span>{' '}
      <span className="w"><span style={{ '--i': 3, '--d': '.5s' }}>través</span></span>{' '}
      <span className="w"><span style={{ '--i': 4, '--d': '.5s' }}>de</span></span>{' '}
      <span className="w"><span style={{ '--i': 4, '--d': '.5s' }}>la</span></span><br />{' '}
      <span className="w"><span className="r" style={{ '--i': 5, '--d': '.5s' }}>tecnología.</span></span>
    </h1>
    <p className="rec-p rec-in" style={{ '--d': '1.1s' }}>Calificaciones, avisos, tareas y pagos de tus hijos en una sola app. Y para la escuela, la plataforma que lo administra todo.</p>
    <div className="rec-acciones rec-in" style={{ '--d': '1.3s' }}>
      <a className="btn btn-red mag" href="#app">Descarga la app <span className="arr">→</span></a>
      <a className="btn btn-line" href="contacto.html">Soy escuela: prueba gratis</a>
    </div>
  </>,
  <>
    <p className="rec-kicker rec-in">Para las familias</p>
    <h2 className="display rec-h"><Frase t="Te avisa al momento." rojas={[3]} d={.1} /></h2>
    <p className="rec-p rec-in" style={{ '--d': '.5s' }}>Notificaciones en tiempo real y recordatorios automáticos, directo en tu celular.</p>
  </>,
  <>
    <p className="rec-kicker rec-in">Para las familias</p>
    <h2 className="display rec-h"><Frase t="Sus calificaciones, al instante." rojas={[3]} d={.1} /></h2>
    <p className="rec-p rec-in" style={{ '--d': '.5s' }}>Calificaciones, avisos, tareas y eventos en un solo lugar, sin perder información importante.</p>
  </>,
  <>
    <p className="rec-kicker rec-in">Para la escuela</p>
    <h2 className="display rec-h"><Frase t="La plataforma que lo administra todo." rojas={[5]} d={.1} /></h2>
    <p className="rec-p rec-in" style={{ '--d': '.5s' }}>Cobranza, becas, gastos y flujo de caja, con la visión completa de planteles, niveles y ciclos.</p>
  </>,
  /* cierre: los aparatos se juntan y se difuminan, aparece el logo y luego "Todo conectado." */
  <>
    <img className="rec-logo" src="/assets/logo-eskolaria.png" alt="Eskolaria" width="600" height="150" />
    <p className="rec-fin" aria-label="Todo conectado.">
      {[...'Todo conectado.'].map((c, i) => <span key={i} aria-hidden="true" style={{ '--i': i }}>{c === ' ' ? '\u00a0' : c}</span>)}
    </p>
  </>,
];
const N = CAPITULOS.length;
const CIERRE = N - 1;
const PASO_MS = 4200;   // tiempo en cada paso del recorrido automático
const CIERRE_MS = 5600; // logo → "Todo conectado." → zoom, y luego baja a la página

export default function Recorrido() {
  const pista = useRef(null);
  const stage = useRef(null);
  const [cap, setCap] = useState(0);
  const [previo, setPrevio] = useState(null);
  // entrada en tres tiempos: 0 fuera · 1 la laptop llega cerrada e inclinada · 2 se endereza, abre y entran los demás
  const [fase, setFase] = useState(0);

  // recorrido automático: arranca solo en cuanto terminan de entrar los aparatos y avanza cada PASO_MS.
  // Mientras corre, la página no se mueve: un gesto hacia abajo adelanta un paso y hacia arriba
  // regresa uno. Al terminar el cierre, la página baja sola a la información.
  const [auto, setAuto] = useState(false);

  useEffect(() => {
    const a = setTimeout(() => setFase(1), 150), b = setTimeout(() => setFase(2), 1900);
    // solo si la página abrió en la portada (no si llegó con un enlace a otra sección)
    const c = setTimeout(() => { if (Math.abs(pista.current.getBoundingClientRect().top) < 4) setAuto(true); }, 1900);
    return () => { clearTimeout(a); clearTimeout(b); clearTimeout(c); };
  }, []);
  const capRef = useRef(0);
  capRef.current = cap;

  const ponCap = n => setCap(c => { if (c !== n) setPrevio(c); return n; });

  const salir = () => {
    setAuto(false);
    const sig = pista.current.closest('section').nextElementSibling;
    if (sig) scrollTo({ top: sig.getBoundingClientRect().top + scrollY + 1, behavior: 'smooth' });
  };

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => {
      // si se fue de la portada (un enlace, un botón), el recorrido se detiene y no lo jala de regreso
      if (Math.abs(pista.current.getBoundingClientRect().top) > 4) return setAuto(false);
      cap < CIERRE ? ponCap(cap + 1) : salir();
    }, cap === CIERRE ? CIERRE_MS : PASO_MS);
    return () => clearTimeout(t);
  }, [auto, cap]);

  useEffect(() => {
    let espera = 0, y0 = null;
    // el recorrido manda solo mientras la portada ocupa la pantalla
    const arriba = () => Math.abs(pista.current.getBoundingClientRect().top) < 4;
    const paso = dir => {
      if (Date.now() < espera) return;
      espera = Date.now() + 850;
      const c = capRef.current;
      if (dir > 0) { if (c >= CIERRE) return salir(); setAuto(true); ponCap(c + 1); }
      else if (c > 0) { setAuto(true); ponCap(c - 1); }
    };
    // hacia arriba en la portada sin pasos atrás deja que la página siga normal
    const manda = dir => arriba() && (dir > 0 || capRef.current > 0);
    // un trackpad manda muchos eventos por gesto (con inercia): solo cuenta el primero tras una pausa
    let ultima = 0;
    const rueda = e => {
      const ahora = Date.now(), pausa = ahora - ultima > 220;
      ultima = ahora;
      if (Math.abs(e.deltaY) < 2) return;
      const dir = Math.sign(e.deltaY);
      if (!manda(dir)) return;
      e.preventDefault();
      if (pausa) paso(dir);
    };
    const tecla = e => {
      const dir = ['ArrowDown', 'PageDown', ' '].includes(e.key) ? 1 : ['ArrowUp', 'PageUp'].includes(e.key) ? -1 : 0;
      if (!dir || e.target.closest?.('input,textarea,select,button,a') || !manda(dir)) return;
      e.preventDefault(); paso(dir);
    };
    const toca = e => { y0 = e.touches[0].clientY; };
    const mueve = e => {
      if (y0 === null) return;
      const dy = y0 - e.touches[0].clientY, dir = Math.sign(dy);
      if (!dir || !manda(dir)) return;
      e.preventDefault();
      if (Math.abs(dy) > 36) { paso(dir); y0 = null; }
    };
    // al volver a la portada desde abajo, el recorrido empieza de nuevo
    let lejos = false;
    const alScroll = () => {
      const y = scrollY - pista.current.offsetTop;
      if (y > innerHeight * .6) lejos = true;
      else if (lejos && y <= 2) { lejos = false; setAuto(false); ponCap(0); }
    };
    addEventListener('wheel', rueda, { passive: false });
    addEventListener('keydown', tecla);
    addEventListener('touchstart', toca, { passive: true });
    addEventListener('touchmove', mueve, { passive: false });
    addEventListener('scroll', alScroll, { passive: true });
    return () => {
      removeEventListener('wheel', rueda); removeEventListener('keydown', tecla);
      removeEventListener('touchstart', toca); removeEventListener('touchmove', mueve); removeEventListener('scroll', alScroll);
    };
  }, []);

  // --s: tamaño base de los aparatos según la pantalla
  useEffect(() => {
    const el = stage.current;
    const ro = new ResizeObserver(([e]) => {
      const { width: w, height: h } = e.contentRect;
      el.style.setProperty('--s', (w < 820 ? Math.min(h / 1100, w / 520) : Math.min(h / 1000, w / 1100)).toFixed(4));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (previo === null) return;
    const t = setTimeout(() => setPrevio(null), 700);
    return () => clearTimeout(t);
  }, [previo, cap]);

  const irA = i => {
    scrollTo({ top: pista.current.offsetTop, behavior: 'smooth' });
    setAuto(true); ponCap(i);
  };

  const texto = (i, sale) => (
    <div key={i} className={'rec-texto' + (i === CIERRE ? ' cierre' : '') + (sale ? ' sale' : '')} aria-hidden={sale || undefined}>{CAPITULOS[i]}</div>
  );

  return (
    <section className="rec" id="inicio" aria-label="Eskolaria para familias y escuelas">
      <div className="rec-pista" ref={pista}>
        <div className={'rec-stage' + (fase > 0 ? ' listo' : '') + (fase > 1 ? ' abierta' : '') + (auto ? ' auto' : '')} ref={stage} data-c={cap}
          style={{ '--paso': (cap === CIERRE ? CIERRE_MS : PASO_MS) + 'ms' }}>
          <Suspense fallback={null}><FondoSeda /></Suspense>
          <div className="rec-halo" aria-hidden="true" />

          <div className="rec-dev rec-lap">
            <div className="rec-flota"><Laptop label="Eskolaria en la web: inicio del sistema con alumnos, ventas, recibos y eventos"><PantallaErp /></Laptop></div>
          </div>
          <div className="rec-dev rec-tab">
            <div className="rec-flota"><div className="rec-tab-caja"><Tableta /></div></div>
          </div>
          <div className="rec-dev rec-cel">
            <div className="rec-flota"><div className="rec-cel-caja"><div className="hero-cel"><Celular /></div></div></div>
          </div>

          <div className="rec-textos">
            {previo !== null && texto(previo, true)}
            {texto(cap, false)}
          </div>

          <ol className="rec-puntos" aria-label="Pasos">
            {CAPITULOS.map((_, i) => (
              <li key={i}><button type="button" aria-label={'Ir al paso ' + (i + 1)} aria-current={i === cap ? 'step' : undefined} onClick={() => irA(i)} /></li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
