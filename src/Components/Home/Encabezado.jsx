import { useMenu } from '../../lib/useMenu';

const enlaces = [
  ['#nosotros', 'Nosotros'],
  ['#beneficios', 'Beneficios'],
  ['#pagos', 'Pagos'],
  ['#paquetes', 'Paquetes'],
  ['#preguntas-frecuentes', 'Preguntas'],
  ['dia.html', 'Un día'],
];

export default function Encabezado() {
  const { abierto, setAbierto, nav } = useMenu();
  return (
    <header id="hdr">
      <nav className={'wrap nav' + (abierto ? ' open' : '')} ref={nav}>
        <a href="#inicio" aria-label="Eskolaria inicio"><img src="/assets/logo-eskolaria.png" alt="Eskolaria" /></a>
        <ul>
          {enlaces.map(([href, texto]) => (
            <li key={href}><a href={href} onClick={() => setAbierto(false)}>{texto}</a></li>
          ))}
        </ul>
        <button className="menu-btn" type="button" aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={abierto} onClick={() => setAbierto(o => !o)}>
          <svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </button>{' '}
        <a className="btn btn-red mag" href="#contacto">Pruébala gratis</a>
      </nav>
    </header>
  );
}
