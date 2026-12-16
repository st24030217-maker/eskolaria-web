import BotonArriba from '../Components/BotonArriba';

/* Marco común de las páginas legales: encabezado con regreso al inicio, título y pie. */
export default function LegalLayout({ titulo, children }) {
  return (
    <>
      <header className="top">
        <div className="wrap">
          <a href="index.html" aria-label="Eskolaria inicio"><img src="/assets/logo-eskolaria.png" alt="Eskolaria" /></a>{' '}
          <a className="pill" href="index.html">← Volver al inicio</a>
        </div>
      </header>
      <main className="wrap doc">
        <span className="kicker">Legal</span>
        <h1>{titulo}</h1>
        {children}
      </main>
      <footer className="foot">
        <div className="wrap">
          <span>© {new Date().getFullYear()} Eskolaria · Desarrollado por Grupo RESO</span>
          <nav><a href="privacidad.html">Privacidad</a><a href="terminos.html">Términos y condiciones</a></nav>
        </div>
      </footer>
      <BotonArriba />
    </>
  );
}
