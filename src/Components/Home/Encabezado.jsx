import { useEffect, useRef } from 'react';
import Dock from './Dock';

// Las anclas (#nosotros…) son de la portada: desde otra página se les antepone
// "index.html" con la prop base. "actual" marca la página en la que se está.
// El tercer dato es el ícono del dock (Dock.jsx), que reemplaza al menú en celular.
const enlaces = [
  ['#nosotros', 'Nosotros', 'i-users'],
  ['#beneficios', 'Beneficios', 'i-zap'],
  ['#pagos', 'Pagos', 'i-card'],
  ['#paquetes', 'Paquetes', 'i-receipt'],
  ['preguntas.html', 'Preguntas', 'i-help'],
  ['opiniones.html', 'Opiniones', 'i-star'],
  ['dia.html', 'Un día', 'i-sun'],
];

export default function Encabezado({ base = '', actual }) {
  const url = href => (href.startsWith('#') ? base + href : href);
  const lista = useRef(null);

  /* En computadora, el mismo efecto lupa del dock sobre las palabras del menú:
     la que está bajo el mouse crece y las vecinas un poco menos. */
  useEffect(() => {
    const ul = lista.current;
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const links = [...ul.querySelectorAll('a')];
    const mueve = e => links.forEach(a => {
      const r = a.getBoundingClientRect();
      const d = Math.abs(e.clientX - (r.left + r.width / 2)) / 110;
      a.style.setProperty('--z', (1 + .22 * Math.max(0, 1 - d)).toFixed(3));
    });
    const sale = () => links.forEach(a => a.style.setProperty('--z', 1));
    ul.addEventListener('mousemove', mueve);
    ul.addEventListener('mouseleave', sale);
    return () => { ul.removeEventListener('mousemove', mueve); ul.removeEventListener('mouseleave', sale); };
  }, []);

  return (
    <>
      <header id="hdr">
        <nav className="wrap nav">
          <a href={url('#inicio')} aria-label="Eskolaria inicio"><img src="/assets/logo-eskolaria.png" alt="Eskolaria" /></a>
          <ul ref={lista}>
            {enlaces.map(([href, texto]) => (
              <li key={href}><a href={url(href)} aria-current={href === actual ? 'page' : undefined}>{texto}</a></li>
            ))}
          </ul>
          <a className="btn btn-red mag" href={url('#app')}>Descarga la app</a>
        </nav>
      </header>
      {/* fuera del header: el header se esconde con transform y eso movería al dock */}
      <Dock enlaces={enlaces} actual={actual} url={url} />
    </>
  );
}
