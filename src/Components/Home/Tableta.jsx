import { quieto as reducir } from '../../lib/movimiento';
import { useEffect, useState } from 'react';

/* iPad de la portada (main.css, .hero-tab). Ciclo: pantalla de inicio con apps → un dedo toca el
   ícono de Eskolaria → la app se abre creciendo desde el ícono → pasan tres pantallas reales →
   la app se cierra encogiéndose hacia su ícono y vuelve a empezar.
   El inicio mide en cqw (ancho de la pantalla): el ícono de Eskolaria va en la fila 1, columna 2,
   y su centro (38.3%, 30%) es el origen de la animación de abrir y cerrar. */
const capturas = ['app-pedido', 'app-calificaciones', 'app-escolar'];

const glifos = {
  calendario: 'M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z',
  correo: 'M4 6h16v12H4zM4 7l8 6 8-6',
  camara: 'M4 8h3l2-2h6l2 2h3v11H4zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  notas: 'M6 3h12v18H6zM9 8h6M9 12h6M9 16h4',
  ajustes: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1',
  mapa: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14',
  reloj: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  fotos: 'M12 12m-3 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0M12 3v4M12 17v4M3 12h4M17 12h4',
  musica: 'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  mensajes: 'M4 5h16v11H9l-5 4z',
  carpeta: 'M3 6h7l2 2h9v11H3z',
  navegador: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5z',
};

// [nombre, glifo, fondo]; null = el ícono de Eskolaria
const apps = [
  ['Calendario', 'calendario', '#ffffff'], null, ['Fotos', 'fotos', '#fbbf24'], ['Cámara', 'camara', '#6b7280'],
  ['Notas', 'notas', '#facc15'], ['Mapas', 'mapa', '#34d399'], ['Reloj', 'reloj', '#111827'], ['Ajustes', 'ajustes', '#9ca3af'],
];
const dock = [['mensajes', '#22c55e'], ['correo', '#3b82f6'], ['navegador', '#0ea5e9'], ['musica', '#f43f5e'], ['carpeta', '#60a5fa']];

const tiempos = { inicio: 2400, toque: 500, cierra: 700 };
const PANTALLA = 3200;

function Glifo({ g, color }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={glifos[g]} /></svg>
  );
}

export default function Tableta() {
  const quieto = typeof window !== 'undefined' && reducir();
  const [fase, setFase] = useState(quieto ? 'app' : 'inicio');
  const [actual, setActual] = useState(0);

  useEffect(() => {
    if (quieto) return;
    let t;
    if (fase === 'inicio') t = setTimeout(() => setFase('toque'), tiempos.inicio);
    else if (fase === 'toque') t = setTimeout(() => setFase('app'), tiempos.toque);
    else if (fase === 'cierra') t = setTimeout(() => { setActual(0); setFase('inicio'); }, tiempos.cierra);
    else t = setTimeout(() => {
      if (actual < capturas.length - 1) setActual(actual + 1);
      else setFase('cierra');
    }, PANTALLA);
    return () => clearTimeout(t);
  }, [fase, actual, quieto]);

  const abierta = fase === 'app';

  return (
    <figure className="hero-tab" role="img" aria-label="Eskolaria App en tableta: se abre desde la pantalla de inicio y muestra un pedido pagado, calificaciones y seguimiento escolar">
      <div className="tab-marco">
        <span className="tab-camara" aria-hidden="true" />
        <div className={'tab-pantalla' + (abierta ? ' abierta' : '')}>
          <div className="tab-home" aria-hidden="true">
            <div className="tab-fecha"><small>lunes 15 de diciembre</small><b>9:41</b></div>
            <div className="tab-apps">
              {apps.map((a, i) => a ? (
                <span key={a[0]} className="tab-ico">
                  <i style={{ background: a[2] }}><Glifo g={a[1]} color={a[2] === '#ffffff' ? '#ef4444' : '#fff'} /></i>{a[0]}
                </span>
              ) : (
                <span key={i} className={'tab-ico esk' + (fase === 'toque' ? ' presionado' : '')}>
                  <i><img src="/assets/isotipo.png" alt="" /></i>Eskolaria
                </span>
              ))}
            </div>
            <div className="tab-dock">
              {dock.map(([g, c]) => <i key={g} style={{ background: c }}><Glifo g={g} color="#fff" /></i>)}
            </div>
            <span className={'tab-dedo' + (fase === 'toque' ? ' toca' : '')} />
          </div>
          <div className="tab-app">
            {capturas.map((c, i) => (
              <img key={c} className={i === actual ? 'on' : i === actual - 1 ? 'sale' : undefined} src={'/assets/capturas/app/' + c + '.jpg'} alt="" width="720" height="1600" />
            ))}
            {actual > 0 && <span key={actual} className="tab-desliza" />}
          </div>
        </div>
      </div>
    </figure>
  );
}
