import { useEffect, useRef, useState } from 'react';
import { APP_STORE, PLAY_STORE } from '../lib/tiendas';
import { paquetes } from '../Data/paquetes';
import { opiniones } from '../Data/opiniones';
import Celular from '../Components/Home/Celular';
import Laptop from '../Components/Home/Laptop';
import PantallaErp from '../Components/Home/PantallaErp';

/* "Eskolaria en un minuto" (historias.css): la información de la portada contada en escenas que
   pasan solas, una idea a la vez, con poco texto. La idea viene de las historias de Instagram
   (una cosa por pantalla, barras de avance) pero con el diseño y el movimiento del sitio.
   - cada escena dura lo suyo (DUR) y entra con su transición: círculo, cortina o fundido;
   - las piezas de cada escena entran escalonadas con --d (segundos);
   - tocar a la derecha adelanta, a la izquierda regresa, mantener presionado pausa (no es necesario:
     todo avanza solo); la última se queda con los botones. */

const TEL = '+525548144255';
const CORREO = 'hola@eskolaria.com';
const estandar = paquetes.find(p => !p.destacado), pro = paquetes.find(p => p.destacado);
const mama = opiniones[0];

/* palabras que suben desde una máscara, una tras otra (como el título del hero) */
function Frase({ t, d = 0, rojas = [] }) {
  return t.split(' ').map((w, i, a) => (
    <span key={i}>
      <span className="w"><span className={rojas.includes(i) ? 'r' : undefined} style={{ '--i': i, '--d': d + 's' }}>{w}</span></span>
      {i < a.length - 1 && ' '}
    </span>
  ));
}

/* contador que sube de 0 a n al aparecer */
function Contador({ n, d = 0, dur = 1600 }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf, t0;
    const paso = t => {
      t0 ??= t + d * 1000;
      const k = Math.max(0, Math.min(1, (t - t0) / dur));
      setV(Math.round(n * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [n, d, dur]);
  return v;
}

/* teléfono con una captura real de la app que se desplaza despacio, como si alguien la revisara */
const Tel = ({ img, d = 0 }) => (
  <div className="h-tel a a-tel" style={{ '--d': d + 's' }}>
    <span className="h-isla" />
    <img src={'/assets/capturas/app/' + img + '.jpg'} alt="" width="720" height="1600" />
  </div>
);

/* aviso como los del celular */
const Aviso = ({ titulo, texto, d, className = '' }) => (
  <div className={'h-aviso a a-aviso ' + className} style={{ '--d': d + 's' }}>
    <span className="h-aviso-ico"><img src="/assets/isotipo.png" alt="" /></span>
    <div><small>Eskolaria</small><b>{titulo}</b><span>{texto}</span></div>
  </div>
);

/* [clase de fondo, transición de entrada, duración en ms (0 = se queda), contenido, texto para lectores] */
const ESCENAS = [
  ['t-tinta', 'fundido', 5200, () => <>
    <div className="h-iso a a-pop" style={{ '--d': '.1s' }} />
    <h1 className="h-display grande"><Frase t="Comunicación educativa a través de la tecnología." d={.5} rojas={[6]} /></h1>
  </>, 'Comunicación educativa a través de la tecnología.'],

  ['t-tinta', 'fundido', 7000, () => <>
    <div className="h-mega-dot" />
    <div className="h-mega-logo" />
    <div className="h-mega-caja">
      <h2 className="h-display h-mega-t"><Frase t="Una escuela." /><br /><Frase t="Un sistema." d={.35} rojas={[0, 1]} /></h2>
    </div>
    <p className="h-display h-mega-end" aria-hidden="true">
      {[...'Todo conectado.'].map((c, i) => <span key={i} style={{ '--i': i }}>{c === ' ' ? '\u00a0' : c}</span>)}
    </p>
  </>, 'Una escuela. Un sistema. Todo conectado.'],

  ['t-rosa', 'cortina', 7500, () => <>
    <p className="h-kicker a a-sube" style={{ '--d': '.5s' }}>Para las familias</p>
    <h2 className="h-display"><Frase t="Te avisa al momento." d={.6} rojas={[3]} /></h2>
    <div className="h-lock a a-tel" style={{ '--d': '.9s' }}><div className="hero-cel"><Celular /></div></div>
  </>, 'Para las familias: Eskolaria te avisa al momento.'],

  ['t-blanco', 'circulo', 6000, () => <>
    <h2 className="h-display"><Frase t="Sus calificaciones, al instante." d={.5} rojas={[3]} /></h2>
    <div className="h-escenario">
      <Tel img="app-calificaciones" d={.7} />
      <Aviso titulo="Nueva calificación" texto="Matemáticas, 2.º parcial: 9.5" d={2.2} className="der" />
    </div>
  </>, 'Sus calificaciones, al instante.'],

  ['t-foto', 'cortina', 6000, () => <>
    <img className="h-fondo" src="/assets/pago-familia.jpg" alt="" />
    <Aviso titulo="Pago recibido" texto="Colegiatura de enero: $3,450.00" d={2} className="arriba" />
    <div className="h-abajo">
      <h2 className="h-display claro"><Frase t="Paga sin hacer fila." d={.6} rojas={[3]} /></h2>
      <ul className="h-chips">
        {['Google Pay', 'Apple Pay', 'OXXO'].map((c, i) => <li key={c} className="a a-pop" style={{ '--d': 1.3 + i * .15 + 's' }}>{c}</li>)}
      </ul>
    </div>
  </>, 'Paga sin hacer fila: Google Pay, Apple Pay u OXXO.'],

  ['t-tinta', 'circulo', 7000, () => <>
    <p className="h-kicker a a-sube" style={{ '--d': '.5s' }}>Para la escuela</p>
    <h2 className="h-display claro"><Frase t="La plataforma que lo administra todo." d={.6} rojas={[5]} /></h2>
    <div className="h-lap a a-lap" style={{ '--d': '1s' }}><Laptop><PantallaErp /></Laptop></div>
    <ul className="h-chips centro">
      {['Administración', 'Docentes', 'Padres'].map((c, i) => <li key={c} className="a a-pop" style={{ '--d': 2.2 + i * .18 + 's' }}>{c}</li>)}
    </ul>
  </>, 'Para la escuela: la plataforma que lo administra todo, con portales para administración, docentes y padres.'],

  ['t-rojo', 'fundido', 5200, () => <>
    <h2 className="h-display grande claro"><Frase t="Cobrar ya no es perseguir." d={.4} /></h2>
    <ul className="h-chips">
      {['Facturación CFDI', 'Pagos en línea', 'Control de morosidad'].map((c, i) => <li key={c} className="a a-pop" style={{ '--d': 1.3 + i * .15 + 's' }}>{c}</li>)}
    </ul>
  </>, 'Cobrar ya no es perseguir: facturación CFDI, pagos en línea y control de morosidad.'],

  ['t-blanco', 'circulo', 4800, () => <>
    <p className="h-numero a a-pop" style={{ '--d': '.4s' }}><Contador n={156} d={.4} />k</p>
    <p className="h-sub a a-sube" style={{ '--d': '1.2s' }}>usuarios en Eskolaria App.</p>
  </>, '156 mil usuarios en Eskolaria App.'],

  ['t-tinta', 'cortina', 7000, () => <>
    <span className="h-comillas a a-pop" style={{ '--d': '.3s' }}>“</span>
    <blockquote className="h-cita">
      {mama.texto.split(' ').map((w, i) => <span key={i} style={{ '--i': i }}>{w} </span>)}
    </blockquote>
    <p className="h-autor a a-sube" style={{ '--d': '2.8s' }}><b>{mama.nombre}</b>{mama.rol}</p>
  </>, 'Opinión de ' + mama.nombre + ', ' + mama.rol + ': ' + mama.texto],

  ['t-hueso', 'fundido', 5500, () => <>
    <h2 className="h-display"><Frase t="Un precio por alumno." d={.4} rojas={[3]} /></h2>
    <div className="h-planes">
      <div className="a a-sube" style={{ '--d': '1s' }}><small>{estandar.corto}</small><b>${estandar.precio}</b><span>MXN por alumno</span></div>
      <div className="pro a a-sube" style={{ '--d': '1.2s' }}><small>{pro.corto}</small><b>${pro.precio}</b><span>MXN por alumno, con IA</span></div>
    </div>
  </>, `Planes: ${estandar.corto} $${estandar.precio} y ${pro.corto} $${pro.precio} MXN por alumno.`],

  ['t-rojo', 'circulo', 0, () => <>
    <div className="h-iso blanco a a-pop" style={{ '--d': '.5s' }} />
    <h2 className="h-display grande claro"><Frase t="¿Empezamos?" d={.7} /></h2>
    <div className="h-acciones">
      <a className="h-btn a a-sube" style={{ '--d': '1.1s' }} href={PLAY_STORE} target="_blank" rel="noopener">Descargar en Google Play</a>
      <a className="h-btn a a-sube" style={{ '--d': '1.2s' }} href={APP_STORE} target="_blank" rel="noopener">Descargar en App Store</a>
      <a className="h-btn linea a a-sube" style={{ '--d': '1.35s' }} href={'tel:' + TEL}>Soy escuela: llámanos</a>
      <a className="h-btn linea a a-sube" style={{ '--d': '1.45s' }} href={'mailto:' + CORREO}>Escríbenos</a>
    </div>
    <a className="h-completa a a-sube" style={{ '--d': '1.7s' }} href="/">Ver la página completa</a>
  </>, '¿Empezamos? Descarga la app o, si eres escuela, llámanos o escríbenos.'],
];

const OSCUROS = ['t-tinta', 't-rojo', 't-foto'];

export default function HistoriasPage() {
  const [actual, setActual] = useState(0);
  const [previa, setPrevia] = useState(null);   // la escena que se va, debajo de la nueva mientras entra
  const [pausa, setPausa] = useState(false);
  const marco = useRef(null);
  const espera = useRef(0);
  const presionado = useRef(false);
  const total = ESCENAS.length;
  const ultima = actual === total - 1;

  const ir = n => {
    n = Math.max(0, Math.min(total - 1, n));
    if (n === actual) return;
    setPrevia(actual);
    setActual(n);
  };

  // la escena anterior se quita cuando la nueva ya la cubrió
  useEffect(() => {
    if (previa === null) return;
    const t = setTimeout(() => setPrevia(null), 1200);
    return () => clearTimeout(t);
  }, [previa, actual]);

  // --s: escala del celular de la portada según el alto del marco
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => marco.current.style.setProperty('--s', Math.min(.85, e.contentRect.height * .55 / 560).toFixed(3)));
    ro.observe(marco.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    ['app-calificaciones'].forEach(c => { new Image().src = '/assets/capturas/app/' + c + '.jpg'; });
    new Image().src = '/assets/pago-familia.jpg';
    const vis = () => setPausa(document.hidden);
    document.addEventListener('visibilitychange', vis);
    return () => document.removeEventListener('visibilitychange', vis);
  });

  useEffect(() => {
    const tecla = e => {
      if (e.key === 'ArrowRight') ir(actual + 1);
      else if (e.key === 'ArrowLeft') ir(actual - 1);
      else if (e.key === ' ') { e.preventDefault(); setPausa(p => !p); }
    };
    addEventListener('keydown', tecla);
    return () => removeEventListener('keydown', tecla);
  });

  const bajar = () => {
    clearTimeout(espera.current);
    espera.current = setTimeout(() => { presionado.current = true; setPausa(true); }, 220);
  };
  const soltar = paso => {
    clearTimeout(espera.current);
    if (presionado.current) { presionado.current = false; setPausa(false); return; }
    ir(actual + paso);
  };

  const escena = (i, sale) => {
    const [tema, tr, , Contenido] = ESCENAS[i];
    return (
      <div key={i} className={'h-esc ' + tema + (sale ? ' sale' : ' tr-' + tr)} aria-hidden={sale || undefined}>
        <div className="h-contenido"><Contenido /></div>
      </div>
    );
  };

  return (
    <main className="h-escena">
      <section ref={marco} className={'h-marco' + (OSCUROS.includes(ESCENAS[actual][0]) ? ' sobre-oscuro' : '') + (pausa ? ' pausado' : '')}
        aria-roledescription="presentación" aria-label="Eskolaria en un minuto">
        {previa !== null && escena(previa, true)}
        {escena(actual, false)}

        <div className="h-barras" aria-hidden="true">
          {ESCENAS.map(([, , dur], i) => (
            <span key={i}>
              {(i < actual || (i === actual && !dur)) && <i className="lleno" />}
              {i === actual && dur > 0 && (
                <i key={actual} className="corre" style={{ animationDuration: dur + 'ms' }} onAnimationEnd={() => ir(actual + 1)} />
              )}
            </span>
          ))}
        </div>
        <div className="h-marca" role="img" aria-label="Eskolaria" />

        <button className="h-zona izq" aria-label="Escena anterior" disabled={actual === 0}
          onPointerDown={bajar} onPointerUp={() => soltar(-1)} onPointerLeave={() => clearTimeout(espera.current)} onContextMenu={e => e.preventDefault()} />
        <button className="h-zona der" aria-label="Escena siguiente" disabled={ultima}
          onPointerDown={bajar} onPointerUp={() => soltar(1)} onPointerLeave={() => clearTimeout(espera.current)} onContextMenu={e => e.preventDefault()} />

        <p className="sr" aria-live="polite">{`Escena ${actual + 1} de ${total}: ${ESCENAS[actual][4]}`}</p>
      </section>
    </main>
  );
}
