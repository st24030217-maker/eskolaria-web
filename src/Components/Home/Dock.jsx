import { useRef } from 'react';

/* Versión web de mobile-dock (reacticx): barra de íconos fija abajo, solo en celular y
   tableta (main.css). Al tocar y deslizar el dedo, el ícono bajo el dedo crece como lupa,
   los vecinos un poco menos y aparece su nombre encima; al soltar se abre esa sección.
   Como en el original, el ancho total no cambia: lo que crece uno se les quita a todos
   por igual, así la barra nunca se sale de la pantalla. Los tamaños se escriben directo
   en el DOM (--s) para no redibujar React en cada movimiento. */
const TAM = 44, PICO = 66, ALCANCE = 1.6;

const tamano = d => TAM + (PICO - TAM) * Math.max(0, 1 - d / ALCANCE);

export default function Dock({ enlaces, actual, url }) {
  const barra = useRef(null);
  const tocando = useRef(false);

  const items = () => [...barra.current.querySelectorAll('.dock-item')];
  const indice = x => {
    const r = barra.current.getBoundingClientRect();
    return ((x - r.left) / r.width) * enlaces.length - 0.5;
  };

  const lupa = a => {
    const els = items(), n = els.length;
    const r = els.map((_, j) => (a === null ? TAM : tamano(Math.abs(a - j))));
    const extra = r.reduce((s, v) => s + v - TAM, 0) / n;
    els.forEach((el, j) => {
      el.style.setProperty('--s', (r[j] - extra).toFixed(2));
      el.classList.toggle('foco', a !== null && Math.round(a) === j);
    });
    barra.current.classList.toggle('activa', a !== null);
  };

  const baja = e => {
    if (e.pointerType === 'mouse') return;
    tocando.current = true;
    barra.current.setPointerCapture(e.pointerId);
    lupa(indice(e.clientX));
  };
  const mueve = e => { if (tocando.current || e.pointerType === 'mouse') lupa(indice(e.clientX)); };
  const suelta = e => {
    if (!tocando.current) return;
    tocando.current = false;
    const i = Math.round(indice(e.clientX));
    lupa(null);
    // con el puntero capturado el navegador no hace clic en el enlace: se abre aquí
    if (i >= 0 && i < enlaces.length) items()[i].click();
  };

  return (
    <nav className="dock" aria-label="Menú">
      <ul ref={barra} onPointerDown={baja} onPointerMove={mueve} onPointerUp={suelta}
        onPointerCancel={() => { tocando.current = false; lupa(null); }}
        onPointerLeave={e => { if (e.pointerType === 'mouse') lupa(null); }}>
        {enlaces.map(([href, texto, icono]) => (
          <li key={href}>
            <a className="dock-item" href={url(href)} aria-current={href === actual ? 'page' : undefined}>
              <span className="dock-ico"><svg className="i"><use href={'#' + icono} /></svg></span>
              <span className="dock-tip">{texto}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
