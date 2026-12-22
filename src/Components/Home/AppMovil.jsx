import { quieto as reducir } from '../../lib/movimiento';
import { useEffect, useRef, useState } from 'react';

/* Mockup de la app abierta para "Todo en la palma de tu mano": teléfono inclinado en 3D con
   capturas reales de Eskolaria App (nombres difuminados) que se ven como historias, y avisos
   que bajan de la isla. Distinto a propósito del celular de la portada (pantalla de bloqueo).

   La tira de historias sigue el comportamiento de StoryStrip de SwiftPieces
   (Copyright (c) 2026 Saivion Hayes, licencia MIT con Commons Clause), llevado a la web:
   - una barra por pantalla; la actual se llena en DURACION ms y al terminar pasa a la siguiente
     (al final vuelve a la primera);
   - las pantallas cambian deslizándose (main.css, .appm-pant).
   Es solo automática: no se puede tocar ni deslizar. Corre mientras se ve en pantalla y sin
   movimiento reducido. */
const DURACION = 4500;

// solo capturas sin datos de prueba a la vista (pagos y agenda muestran los alumnos "ESKOLARIA" de la cuenta demo)
const pantallas = [
  ['app-noticias', 'Noticias y comunicados del plantel'],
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

export default function AppMovil() {
  const [actual, setActual] = useState(0);
  const [previa, setPrevia] = useState(null);     // la que sale deslizándose; null = aún no se ha movido
  const [vista, setVista] = useState(false);      // las demás capturas se cargan al asomarse la sección
  const [visible, setVisible] = useState(false);
  const [quieto] = useState(() => reducir());
  const raiz = useRef(null);
  const total = pantallas.length;
  const pausado = !visible || quieto;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting);
      if (e.isIntersecting) setVista(true);
    }, { threshold: 0.3 });
    io.observe(raiz.current);
    return () => io.disconnect();
  }, []);

  // la actual sale deslizándose hacia la izquierda y la siguiente entra por la derecha
  const siguiente = () => { setPrevia(actual); setActual((actual + 1) % total); };

  return (
    <div className="appm" ref={raiz}>
      <div className="appm-in">
        <div className="appm-glow" aria-hidden="true" />
        <div className="appm-phone">
          <div className={'appm-screen' + (previa !== null ? ' mueve' : '')}>
            {pantallas.map(([img], i) => (vista || i === 0) && (
              <img
                key={img} className={'appm-pant' + (i === actual ? ' on' : i === previa ? ' sale' : '')}
                src={'/assets/capturas/app/' + img + '.jpg'} alt="" width="720" height="1600" loading="lazy" draggable="false"
              />
            ))}
            <span className="appm-isla" aria-hidden="true" />

            <div className="appm-story" role="img" aria-label={'Pantallas de Eskolaria App: ' + pantallas.map(p => p[1]).join(', ')}>
              <div className="appm-barras" aria-hidden="true">
                {pantallas.map(([img], i) => (
                  <span key={img}>
                    {i < actual && <i className="lleno" />}
                    {i === actual && (
                      <i
                        key={actual} className="corre"
                        style={{ animationDuration: DURACION + 'ms', animationPlayState: pausado ? 'paused' : 'running' }}
                        onAnimationEnd={siguiente}
                      />
                    )}
                  </span>
                ))}
              </div>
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
