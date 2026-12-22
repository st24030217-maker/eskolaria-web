import { quieto } from '../../lib/movimiento';
import { useEffect, useRef, useState } from 'react';
import { notificaciones } from '../../Data/notificaciones';

const CADA = 3400, PRIMERA = 1600, MAX = 2;

/* Pantalla de bloqueo: llegan notificaciones de Eskolaria una tras otra.
   Solo avanza cuando el celular está en pantalla; con "reducir movimiento" se queda quieta. */
export default function Celular() {
  const phone = useRef(null);
  const [lista, setLista] = useState([{ id: 0, msg: notificaciones[0], etapa: 'in', hace: false }]);
  const [ping, setPing] = useState(false);

  useEffect(() => {
    if (quieto()) return;
    let siguiente = 1, visto = 0, id = 1;
    const timers = new Set();
    const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); };

    const llega = () => {
      const nuevo = { id: id++, msg: notificaciones[siguiente++ % notificaciones.length], etapa: 'new', hace: false };
      setLista(l => {
        const vivas = l.filter(x => x.etapa !== 'out').map(x => ({ ...x, hace: true }));
        const salen = vivas.slice(MAX - 1).map(x => ({ ...x, etapa: 'out' }));
        return [nuevo, ...vivas.slice(0, MAX - 1), ...salen, ...l.filter(x => x.etapa === 'out')];
      });
      /* primero se dibuja cerrada y un instante después se abre, para que se anime
         (con un temporizador y no con cuadros de animación, que se pausan en pestañas ocultas) */
      later(() => setLista(l => l.map(x => (x.id === nuevo.id ? { ...x, etapa: 'in' } : x))), 60);
      later(() => setLista(l => l.filter(x => x.etapa !== 'out')), 800);
      setPing(true);
      later(() => setPing(false), 1700);
      phone.current?.animate(
        [{ rotate: '0deg' }, { rotate: '-1.6deg' }, { rotate: '1.6deg' }, { rotate: '-1deg' }, { rotate: '.6deg' }, { rotate: '0deg' }],
        { duration: 520, delay: 120, easing: 'ease-out' });
    };

    const reloj = setInterval(() => {
      const r = phone.current?.getBoundingClientRect(), vh = innerHeight;
      const enPantalla = r && !document.hidden && r.top < vh * .8 && r.bottom > vh * .2;
      if (!enPantalla) { visto = 0; return; }
      visto += 200;
      if (visto === PRIMERA || (visto > PRIMERA && (visto - PRIMERA) % CADA === 0)) llega();
    }, 200);

    return () => { clearInterval(reloj); timers.forEach(clearTimeout); };
  }, []);

  return (
    <div className="lock-wrap">
      <figure className="lock" role="img" aria-label="Un celular con la pantalla de bloqueo recibiendo notificaciones de Eskolaria: pagos, calificaciones, avisos y tareas">
        <div className="lock-pill" />
        {/* el cuerpo lleva los botones laterales y se mueve con el teléfono (flota y vibra) */}
        <div className="lock-cuerpo" ref={phone}>
          <div className={'lock-phone' + (ping ? ' ping' : '')}>
            <span className="island"><img src="/assets/isotipo.png" alt="" /><i /></span>
            <img className="lock-logo" src="/assets/logo-eskolaria-blanco.png" alt="" width="600" height="150" />
            <div className="lock-time"><small>lunes 15 de diciembre</small>9:41</div>
            <div className="notifs">
              {lista.map(({ id, msg: [titulo, texto], etapa, hace }) => (
                <div className={'nw' + (etapa === 'in' ? '' : ' ' + etapa)} key={id}>
                  <div>
                    <div className="notif">
                      <span className="notif-ico"><img src="/assets/isotipo.png" alt="" /></span>
                      <div>
                        <p className="notif-top"><b>Eskolaria</b><span>{hace ? 'hace 1 min' : 'ahora'}</span></p>
                        <p><b>{titulo}</b></p>
                        <p>{texto}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <span className="home-bar" />
            <span className="lock-brillo" aria-hidden="true" />
          </div>
        </div>
      </figure>
    </div>
  );
}
