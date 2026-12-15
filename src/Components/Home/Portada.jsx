import { lazy, Suspense } from "react";

// La librería de shaders pesa ~1 MB: el fondo se carga en un archivo aparte,
// después de la página, y aparece con un fundido cuando está listo.
const FondoSeda = lazy(() => import("./FondoSeda"));

export default function Portada() {
  return (
    <section className="hero" id="inicio">
      <Suspense fallback={null}><FondoSeda /></Suspense>
      <div className="hero-fade" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="kicker rv">App para familias y escuelas · Hecho en México</div>
          <h1 className="display hero-t" aria-label="Comunicación educativa a través de la tecnología.">
            <span className="w"><span style={{ '--i': "0" }}>Comunicación</span></span><br />{" "}<span className="w"><span className="m" style={{ '--i': "1" }}>educativa</span></span>{" "}<span className="w"><span className="ghost-k" style={{ '--i': "2" }}><img src="/assets/isotipo.png" alt="" /></span></span><br />{" "}<span className="w"><span style={{ '--i': "3" }}>a</span></span>{" "}<span className="w"><span style={{ '--i': "3" }}>través</span></span>{" "}<span className="w"><span style={{ '--i': "4" }}>de</span></span>{" "}<span className="w"><span style={{ '--i': "4" }}>la</span></span><br />{" "}<span className="w"><span className="r" style={{ '--i': "5" }}>tecnología.</span></span>
          </h1>
          <div className="rv d2">
            <p>Calificaciones, avisos, tareas y pagos de tus hijos en una sola app. Y para la escuela, la plataforma que lo administra todo.</p>
            <div className="actions">
              <a className="btn btn-red mag" href="#app">Descarga la app{" "}<span className="arr">→</span></a>{" "}<a className="btn btn-line" href="#contacto">Soy escuela: prueba gratis</a>
            </div>
          </div>
        </div>
        <div className="stage rv d3">
          <figure className="browser">
            <div className="bbar" aria-hidden="true"><i /><i /><i /></div>
            <img src="/assets/capturas/web-grados.png" alt="Eskolaria en la web: catálogo de grados por nivel escolar" width="1868" height="956" />
          </figure>
          <img className="hand" src="/assets/capturas/app-pagos-mano.png" alt="EskolariApp en el celular: pagos pendientes de colegiatura con saldo, descuento y recargo" width="726" height="709" />
        </div>
      </div>
    </section>
  );
}
