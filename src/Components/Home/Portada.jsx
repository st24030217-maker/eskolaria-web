import { quieto } from '../../lib/movimiento';
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import Celular from "./Celular";
import Laptop from "./Laptop";
import PantallaErp from "./PantallaErp";
import Tableta from "./Tableta";

// La librería de shaders pesa ~1 MB: el fondo se carga en un archivo aparte,
// después de la página, y aparece con un fundido cuando está listo.
const FondoSeda = lazy(() => import("./FondoSeda"));

// Carrusel de aparatos del escenario (main.css, .car): cada 6s pasa al centro el siguiente.
// laptop, celular, iPad
const aparatos = ['lap', 'cel', 'tab'];
const LUGAR = ['centro', 'der', 'izq'];
const CICLO = 6000;

export default function Portada() {
  const escenario = useRef(null);
  const [actual, setActual] = useState(0);

  // --s: escala del celular y el iPad según el ancho del escenario (miden en px)
  useLayoutEffect(() => {
    const el = escenario.current;
    const ro = new ResizeObserver(([e]) => el.style.setProperty('--s', (e.contentRect.width * 0.00125).toFixed(4)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // avanza solo, sin clics: no se puede elegir a mano
  useEffect(() => {
    if (quieto()) return;
    const t = setInterval(() => setActual(a => (a + 1) % aparatos.length), CICLO);
    return () => clearInterval(t);
  }, []);

  const lugar = i => LUGAR[(i - actual + aparatos.length) % aparatos.length];
  return (
    <section className="hero" id="inicio">
      <Suspense fallback={null}><FondoSeda /></Suspense>
      <div className="hero-fade" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 className="display hero-t" aria-label="Comunicación educativa a través de la tecnología.">
            <span className="w"><span style={{ '--i': "0" }}>Comunicación</span></span><br />{" "}<span className="w"><span className="m" style={{ '--i': "1" }}>educativa</span></span>{" "}<span className="w"><span className="ghost-k" style={{ '--i': "2" }}><img src="/assets/isotipo.png" alt="" /></span></span><br />{" "}<span className="w"><span style={{ '--i': "3" }}>a</span></span>{" "}<span className="w"><span style={{ '--i': "3" }}>través</span></span>{" "}<span className="w"><span style={{ '--i': "4" }}>de</span></span>{" "}<span className="w"><span style={{ '--i': "4" }}>la</span></span><br />{" "}<span className="w"><span className="r" style={{ '--i': "5" }}>tecnología.</span></span>
          </h1>
          <div className="rv d2">
            <p>Calificaciones, avisos, tareas y pagos de tus hijos en una sola app. Y para la escuela, la plataforma que lo administra todo.</p>
            <div className="actions">
              <a className="btn btn-red mag" href="#app">Descarga la app{" "}<span className="arr">→</span></a>{" "}<a className="btn btn-line" href="contacto.html">Soy escuela: prueba gratis</a>
            </div>
          </div>
        </div>
        <div className="stage rv d3" ref={escenario}>
          <div className={'car car-lap ' + lugar(0)}>
            <Laptop className="hero-lap" label="Eskolaria en la web: inicio del sistema con alumnos, timbres CFDI, ventas, recibos, cobranza y eventos"><PantallaErp /></Laptop>
          </div>
          <div className={'car car-cel ' + lugar(1)}>
            <div className="hero-cel"><Celular /></div>
          </div>
          <div className={'car car-tab ' + lugar(2)}>
            <Tableta />
          </div>
        </div>
      </div>
    </section>
  );
}
