import { useLayoutEffect, useRef } from 'react';

/* Inicio del sistema web de Eskolaria (erp.eskolaria.com), copiado de una captura
   real y dibujado en vivo dentro de la laptop de la portada (main.css, .erp).
   Se arma al tamaño de la captura (1496×935 px) y se escala al ancho de la pantalla con --k,
   así cada medida es la misma que en el sistema. En un ciclo de 12s el cursor recorre el menú,
   las cifras cuentan, la palomita de "¡Estás al día!" se traza y entra el evento.
   El nombre del colegio es de demostración. Es decorativo: la figura lleva la descripción. */
const ANCHO = 1496;

const trazos = {
  inicio: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  accesos: 'M7 11V7a5 5 0 0 1 9.6-2M5 11h14v10H5z',
  difusion: 'M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M7 9h7M7 13h7M7 16h4',
  escolares: 'M6 3h12v18l-6-4-6 4z',
  admin: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM21 21l-5.6-5.6',
  crm: 'M3 5h18v14H3zM7 10h4M7 14h6M15 9.5h2.5M15 13h2.5',
  estadisticas: 'M4 4v16h16M8 16v-4M12 16V8M16 16v-6',
  admisiones: 'M15 20v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M8.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM19 8v6M22 11h-6',
  factura: 'M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6',
  tienda: 'M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5v.01',
  inventario: 'M3 21V9l9-5 9 5v12M7 21v-7h10v7M7 17.5h10',
  finanzas: 'M9 3h6l-1.5 3h-3zM12 6c-5 2-7 6-7 9a5 5 0 0 0 5 5h4a5 5 0 0 0 5-5c0-3-2-7-7-9zM12 10v8M14.2 11.5H11a1.5 1.5 0 0 0 0 3h2a1.5 1.5 0 0 1 0 3H9.8',
  persona: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 20c.5-3 3.3-4.6 7-4.6s6.5 1.6 7 4.6',
  dinero: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 6.5v11M14.6 8.8H11a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9.2',
  plegar: 'M5 5v14M17 6l-6 6 6 6',
  adelante: 'M9 5l7 7-7 7',
};
const Ico = ({ n, className = 'erp-i' }) => <svg className={className} viewBox="0 0 24 24"><path d={trazos[n]} /></svg>;

const menu = [
  ['Inicio', 'inicio'], ['Accesos autorizados', 'accesos'], ['Difusión', 'difusion'],
  ['Escolares', 'escolares', 1], ['Administración', 'admin', 1], ['CRM Prospectos', 'crm', 1],
  ['Estadísticas', 'estadisticas', 1], ['Admisiones', 'admisiones', 1], ['Facturación', 'factura', 1],
  ['Gestion de Becas', null, 1], ['Tienda Online', 'tienda', 1], ['Inventario', 'inventario', 1], ['Finanzas', 'finanzas', 1],
];

const cifras = [
  { t: 'Alumnos', c: 'az', i: 'persona', n: 1153 },
  { t: 'Timbres CFDI', c: 'am', i: 'persona', n: 18 },
  { t: 'Ventas', c: 'ro', i: 'dinero', fijo: '$248,500.00' },
  { t: 'Recibos', c: 've', i: 'persona', n: 342 },
];

export default function PantallaErp() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const ro = new ResizeObserver(([e]) => el.style.setProperty('--k', e.contentRect.width / ANCHO));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="erp" ref={ref} aria-hidden="true">
      <div className="erp-in">
        <aside className="erp-side">
          <div className="erp-logo"><img src="/assets/logo-eskolaria-blanco.png" alt="" /></div>
          <small className="erp-cole">Colegio demo campus centro</small>
          <ul>
            <li className="erp-hover" />
            {menu.map(([t, i, sub]) => (
              <li key={t} className={i ? '' : 'sin-i'}>{i && <Ico n={i} />}{t}{sub && <Ico n="adelante" className="erp-i erp-sub" />}</li>
            ))}
          </ul>
          <svg className="erp-cursor" viewBox="0 0 24 24"><path d="M5 3l14 8-6 1.6L9.6 19z" /></svg>
        </aside>

        <div className="erp-top">
          <Ico n="plegar" />
          <span className="erp-msj"><svg viewBox="0 0 24 24"><path d="M12 2.5C6.6 2.5 2.5 6.4 2.5 11.5c0 2.7 1.1 5 3 6.6v3.4l3.2-1.8c1 .3 2.1.5 3.3.5 5.4 0 9.5-3.9 9.5-9S17.4 2.5 12 2.5z" /><path className="rayo" d="M6.5 14l4-4.2 2.3 2.2 4.4-2.4-4 4.2-2.3-2.2z" /></svg></span>
          <span className="erp-campana"><svg viewBox="0 0 24 24"><path d="M12 2.5a1.5 1.5 0 0 1 1.5 1.5v.7A6 6 0 0 1 18 10.5v4.3l2 2.7v1H4v-1l2-2.7v-4.3a6 6 0 0 1 4.5-5.8V4A1.5 1.5 0 0 1 12 2.5zM9.8 20h4.4a2.2 2.2 0 0 1-4.4 0z" /></svg></span>
          <span className="erp-yo"><svg viewBox="0 0 24 24"><path d="M12 12a4.6 4.6 0 1 0 0-9.2 4.6 4.6 0 0 0 0 9.2zM3.5 21.5c.6-4.3 4-6.8 8.5-6.8s7.9 2.5 8.5 6.8z" /></svg></span>
        </div>

        {cifras.map((c, k) => (
          <div key={c.t} className={'erp-card erp-cifra erp-' + c.c} style={{ left: 295 + k * 295.5 }}>
            <i><Ico n={c.i} /></i>
            <small>{c.t}</small>
            {c.fijo ? <b>{c.fijo}</b> : <b className="erp-num" style={{ '--to': c.n }} />}
          </div>
        ))}

        <div className="erp-card erp-aldia">
          <svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24" /><path d="M14.5 27.5l7.5 7.5 15.5-16" /></svg>
          <b>¡Estás al día!</b>
        </div>

        <div className="erp-card erp-eventos">
          <b>Eventos</b>
          <em className="erp-cuantos">1 Evento</em>
          <div className="erp-ev">
            <span>16</span>
            <b>Festival navideño</b>
            <small>Dic - 2026 <em>Asistencia confirmada</em></small>
          </div>
        </div>
      </div>
    </div>
  );
}
