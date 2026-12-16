import { useEffect, useRef, useState } from 'react';

/* Mockup de la app abierta para "Todo en la palma de tu mano": teléfono inclinado en 3D con
   capturas reales de Eskolaria App (nombres difuminados) que se ven como historias, y avisos
   que bajan de la isla. Distinto a propósito del celular de la portada (pantalla de bloqueo).

   La tira de historias sigue el comportamiento de StoryStrip de SwiftPieces
   (Copyright (c) 2026 Saivion Hayes, licencia MIT con Commons Clause), llevado a la web:
   - una barra por pantalla; la actual se llena en DURACION ms y al terminar pasa a la siguiente
     (al final vuelve a la primera);
   - tocar el 30 % izquierdo regresa y el resto avanza, con un chevrón de vidrio que destella;
   - mantener presionado (200 ms) pausa: las barras se atenúan y una burbuja "Pausado" sale de
     ellas, y regresa al soltar;
   - teclado: flechas para moverse y espacio para pausar.
   Solo corre sola mientras se ve en pantalla y sin movimiento reducido; tocar siempre funciona. */
const DURACION = 3200;

const pantallas = [
  ['app-servicios-pagar', 'Pagos pendientes listos para pagar'],
  ['app-noticias', 'Noticias y comunicados del plantel'],
  ['app-calificaciones', 'Calificaciones con el promedio general y por materia'],
  ['app-agenda', 'Agenda con los eventos del mes'],
  ['app-escolar', 'Seguimiento escolar de cada hijo'],
  ['app-menu', 'Tienda con el menú del día'],
  ['app-chat', 'Conversación con la escuela'],
];

/* avisos que bajan de la isla del teléfono, uno tras otro (la animación es solo CSS) */
const avisos = [
  ['i-check', 'ok', 'Pago recibido', 'Colegiatura de enero · $3,450.00'],
  ['i-bell', '', 'Aviso de la dirección', 'Mañana la salida es a las 12:00'],
  ['i-chart', '', 'Nueva calificación', 'Matemáticas, 2.º parcial: 9.5'],
];

const Icono = ({ id }) => <svg className="i"><use href={'#' + id} /></svg>;
const vibrar = ms => navigator.vibrate?.(ms);

export default function AppMovil() {
  const [actual, setActual] = useState(0);
  const [vuelta, setVuelta] = useState(0);        // reinicia el segmento al regresar desde la primera
  const [presionado, setPresionado] = useState(false);
  const [visible, setVisible] = useState(false);
  const [enfocado, setEnfocado] = useState(false);  // solo anuncia los cambios con la historia enfocada
  const [pista, setPista] = useState(null);       // { adelante, n }: chevrón que destella al tocar
  const [quieto] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const raiz = useRef(null);
  const toque = useRef(null);
  const espera = useRef(0);
  const total = pantallas.length;
  const pausado = presionado || !visible || quieto;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(raiz.current);
    return () => { io.disconnect(); clearTimeout(espera.current); };
  }, []);

  useEffect(() => {
    if (!pista) return;
    const t = setTimeout(() => setPista(p => (p === pista ? null : p)), 650);
    return () => clearTimeout(t);
  }, [pista]);

  // un paso que pidió quien ve (tocar, flechas); el avance del reloj no vibra
  const paso = adelante => {
    if (adelante) setActual(a => (a + 1) % total);
    else if (actual > 0) setActual(actual - 1);
    else setVuelta(v => v + 1);
    vibrar(6);
  };

  const bajar = e => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    toque.current = { x: e.clientX, y: e.clientY };
    clearTimeout(espera.current);
    espera.current = setTimeout(() => { setPresionado(true); vibrar(12); }, 200);
  };

  const soltar = e => {
    clearTimeout(espera.current);
    const inicio = toque.current;
    toque.current = null;
    if (presionado) { setPresionado(false); return; }
    if (!inicio || Math.hypot(e.clientX - inicio.x, e.clientY - inicio.y) >= 12) return;
    const r = e.currentTarget.getBoundingClientRect();
    const adelante = e.clientX - r.left >= r.width * 0.3;
    setPista({ adelante, n: (pista?.n ?? 0) + 1 });
    paso(adelante);
  };

  // el sistema canceló el toque (scroll, llamada): se suelta la pausa
  const cancelar = () => { clearTimeout(espera.current); toque.current = null; setPresionado(false); };

  const tecla = e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); paso(true); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); paso(false); }
    else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); setPresionado(p => !p); }
  };

  return (
    <div className="appm" ref={raiz}>
      <div className="appm-in">
        <div className="appm-glow" aria-hidden="true" />
        <div className="appm-phone">
          <div className="appm-screen">
            {pantallas.map(([img], i) => (
              <img key={img} className={'appm-pant' + (i === actual ? ' on' : '')} src={'/assets/capturas/app/' + img + '.jpg'} alt="" width="720" height="1600" loading="lazy" />
            ))}
            <span className="appm-isla" aria-hidden="true" />

            <div
              className="appm-story" tabIndex={0} role="group" aria-roledescription="historia"
              aria-label="Pantallas de Eskolaria App. Flechas para cambiar, espacio para pausar."
              onPointerDown={bajar} onPointerUp={soltar} onPointerCancel={cancelar}
              onContextMenu={e => e.preventDefault()} onKeyDown={tecla}
              onFocus={() => setEnfocado(true)} onBlur={() => setEnfocado(false)}
            >
              <div className="appm-barras" aria-hidden="true">
                {pantallas.map(([img], i) => (
                  <span key={img}>
                    {i < actual && <i className="lleno" />}
                    {i === actual && (
                      <i
                        key={actual + '-' + vuelta} className="corre"
                        style={{ animationDuration: DURACION + 'ms', animationPlayState: pausado ? 'paused' : 'running' }}
                        onAnimationEnd={() => setActual(a => (a + 1) % total)}
                      />
                    )}
                  </span>
                ))}
              </div>
              <span className={'appm-pausa' + (presionado ? ' fuera' : '')} aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></svg>
                <b>Pausado</b>
              </span>
              {pista && (
                <span key={pista.n} className={'appm-pista ' + (pista.adelante ? 'der' : 'izq')} aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d={pista.adelante ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'} /></svg>
                </span>
              )}
              <span className="sr" aria-live={enfocado ? 'polite' : 'off'}>
                {'Pantalla ' + (actual + 1) + ' de ' + total + ': ' + pantallas[actual][1] + (presionado ? ', en pausa' : '')}
              </span>
            </div>

            <div className="appm-toasts" aria-hidden="true">
              {avisos.map(([id, clase, titulo, texto]) => (
                <div className="appm-toast" key={titulo}>
                  <i className={clase}><Icono id={id} /></i>
                  <div><b>{titulo}</b><small>{texto}</small></div>
                  <span>ahora</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
