import { useMenu } from '../../lib/useMenu';

const enlaces = [
  ['dia.html', 'Un día', true],
  ['index.html#portales', 'Portales'],
  ['index.html#pagos', 'Pagos'],
  ['index.html#modulos', 'Módulos'],
  ['opiniones.html', 'Opiniones'],
];

export default function Encabezado() {
  const { abierto, setAbierto, nav } = useMenu();
  return (
    <header id="hdr">
      <nav className={'wrap nav' + (abierto ? ' open' : '')} ref={nav}>
        <a href="index.html" aria-label="Eskolaria inicio"><img src="/assets/logo-eskolaria.png" alt="Eskolaria" /></a>
        <ul>
          {enlaces.map(([href, texto, actual]) => (
            <li key={href}><a href={href} aria-current={actual ? 'page' : undefined} onClick={() => setAbierto(false)}>{texto}</a></li>
          ))}
        </ul>
        <button className="menu-btn" type="button" aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={abierto} onClick={() => setAbierto(o => !o)}>
          <svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </button>{' '}
        <a className="btn btn-red mag" href="#contacto">Pide tu demo</a>
      </nav>
    </header>
  );
}
