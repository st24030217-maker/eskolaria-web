import { useEffect, useRef, useState } from 'react';

/* Video promocional vertical de Eskolaria App hecho en código (estilos: src/assets/promo.css).
   Color principal: el petróleo de la marca, con rojo, blanco y negro (sin fondos rosas, que se
   pierden con las capturas). Cada escena tiene movimiento de principio a fin: el teléfono entra
   girando en 3D y sigue flotando; los avisos se salen de la pantalla hacia la cámara.
   El tiempo sale del reloj (performance.now), no de los cuadros: dura lo mismo en cualquier equipo.
   Para cambiar el orden, la duración o el texto de una escena, edita ESCENAS. */

const APP = '/assets/capturas/app/';
const FOTOS = ['app-inicio', 'app-calificaciones', 'app-escolar', 'app-agenda', 'app-servicios-pagar', 'app-noticias', 'app-mis-alumnos']
  .map(f => APP + f + '.jpg');

function Tel({ src, className = '', children }) {
  return (
    <div className={'pr-tel ' + className}>
      <div className="pr-tel-cuerpo">
        <div className="pr-tel-pantalla">{src && <img src={src} alt="" />}{children}</div>
        <i className="pr-tel-isla" />
      </div>
    </div>
  );
}

function Aviso({ titulo, texto, className = '', style }) {
  return (
    <div className={'pr-aviso ' + className} style={style}>
      <span className="pr-aviso-ico" />
      <div><b>{titulo}</b><span>{texto}</span></div>
    </div>
  );
}

function Titulo({ a, b, className = '' }) {
  return (
    <h3 className={'pr-titulo ' + className}>
      <span className="pr-renglon"><span>{a}</span></span>
      <span className="pr-renglon pr-renglon-2"><span>{b}</span></span>
    </h3>
  );
}

// [duración en ms, fondo, contenido]
const ESCENAS = [
  [1700, 'petroleo', () => <>
    <Tel src={APP + 'app-inicio.jpg'} className="pr-pos-centro pr-gira-entra" />
    <Aviso className="pr-sale pr-aviso-a" titulo="Pago recibido" texto="Colegiatura de diciembre · $3,450.00" />
  </>],
  [1200, 'blanco', () => <>
    <Tel src={APP + 'app-calificaciones.jpg'} className="pr-pos-centro pr-tel-frente pr-acerca" />
    <div className="pr-nota pr-sale"><span>Matemáticas<br />2.º parcial</span><b>9.5</b></div>
  </>],
  [1400, 'rojo', () => <>
    <Titulo a="Tu nueva" b="app escolar" />
    <Tel src={APP + 'app-escolar.jpg'} className="pr-pos-abajo pr-sube" />
  </>],
  [1600, 'claro', () => <>
    <Tel src={APP + 'app-agenda.jpg'} className="pr-pos-centro pr-tel-derecha pr-voltea" />
    <Aviso className="pr-sale pr-aviso-b rojo" titulo="Aviso de la dirección" texto="Mañana la salida es a las 12:00." />
    <Aviso className="pr-sale pr-aviso-c petroleo" style={{ animationDelay: '.6s' }} titulo="Asistencia" texto="Entrada registrada a las 7:52." />
  </>],
  [1500, 'petroleo', () => <>
    <Titulo a="Paga desde" b="tu celular" />
    <Tel src={APP + 'app-servicios-pagar.jpg'} className="pr-pos-abajo pr-sube" />
    <div className="pr-ticket pr-sale" style={{ animationDelay: '.55s' }}><div><span>Colegiatura · Diciembre</span><b>Pago en línea</b></div><em>Pagado</em></div>
  </>],
  [1400, 'blanco', () => (
    <>
      <Tel src={APP + 'app-noticias.jpg'} className="pr-pos-centro pr-tel-chico pr-acerca" />
      <div className="pr-pildoras">
        {[['Calificaciones', 'rojo'], ['Avisos', 'petroleo'], ['Tareas', 'negro'], ['Pagos', 'rojo'], ['Agenda', 'petroleo'], ['Boletines', 'negro']]
          .map(([t, c], i) => <span className={'pr-pildora ' + c} style={{ '--i': i }} key={t}>{t}</span>)}
      </div>
    </>
  )],
  // "Todo en tu mano": el texto y el teléfono se quedan; solo cambia el fondo, tres veces
  [600, 'petroleo', () => <><Titulo a="Todo en" b="tu mano" /><Tel src={APP + 'app-mis-alumnos.jpg'} className="pr-pos-abajo pr-sube" /></>],
  [550, 'rojo', () => <><Titulo a="Todo en" b="tu mano" className="pr-quieto" /><Tel src={APP + 'app-mis-alumnos.jpg'} className="pr-pos-abajo pr-sigue" /></>],
  [750, 'negro', () => <><Titulo a="Todo en" b="tu mano" className="pr-quieto" /><Tel src={APP + 'app-mis-alumnos.jpg'} className="pr-pos-abajo pr-sigue-2" /></>],
  [1500, 'rojo', () => (
    <div className="pr-marca">
      <img className="pr-pop" src="/assets/logo-eskolaria-blanco.png" alt="" />
      <span className="pr-aparece">La escuela de tus hijos en tu celular.</span>
    </div>
  )],
  [950, 'negro', () => <p className="pr-presenta"><span>Te</span> <span>presentamos</span></p>],
  [1200, 'blanco', () => <img className="pr-logo-grande pr-pop" src="/assets/logo-eskolaria.png" alt="" />],
  [1900, 'petroleo', () => (
    <Tel className="pr-pos-centro pr-gira-entra">
      <div className="pr-bloqueo">
        <span className="pr-hora">9:41</span>
        <span className="pr-fecha">lunes</span>
        <Aviso className="pr-sale pr-aviso-bloqueo" style={{ animationDelay: '.7s' }} titulo="Eskolaria" texto="Nueva calificación · Matemáticas: 9.5" />
      </div>
    </Tel>
  )],
];
const TOTAL = ESCENAS.reduce((s, [d]) => s + d, 0);
const INICIOS = ESCENAS.reduce((a, [d], i) => (a.push(i ? a[i - 1] + ESCENAS[i - 1][0] : 0), a), []);

export default function PromoEskolaria({ className = '', label = 'Video de Eskolaria App' }) {
  const caja = useRef(null);
  const [n, setN] = useState(0);
  const [vuelta, setVuelta] = useState(0);

  // precarga las capturas para que ninguna escena aparezca vacía
  useEffect(() => { [...FOTOS, '/assets/logo-eskolaria.png', '/assets/logo-eskolaria-blanco.png'].forEach(s => { new Image().src = s; }); }, []);

  // reloj: corre solo mientras se ve; al volver a verse empieza desde el principio
  useEffect(() => {
    let raf = 0, t0 = 0, visible = false;
    const paso = ahora => {
      const t = ahora - t0, v = Math.floor(t / TOTAL), r = t % TOTAL;
      let i = INICIOS.length - 1;
      while (INICIOS[i] > r) i--;
      setN(i); setVuelta(v);
      raf = requestAnimationFrame(paso);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !visible) { visible = true; t0 = performance.now(); raf = requestAnimationFrame(paso); }
      else if (!e.isIntersecting && visible) { visible = false; cancelAnimationFrame(raf); }
    }, { threshold: .3 });
    io.observe(caja.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  const [dur, fondo, contenido] = ESCENAS[n];
  return (
    <div className={'pr ' + className} ref={caja} role="img" aria-label={label}>
      <div className={'pr-escena ' + fondo} style={{ '--dur': dur + 'ms' }} key={vuelta + '-' + n}>{contenido()}</div>
    </div>
  );
}
