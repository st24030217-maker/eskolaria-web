import { APP_STORE, PLAY_STORE } from '../../lib/tiendas';
import TextoRota from './TextoRota';
import { abrirTienda } from '../../lib/abrirTienda';

const PALABRAS = ['calificaciones', 'avisos', 'tareas', 'pagos'];

/* Al tocar una tienda: efecto aura y luego se abre la tienda del teléfono (lib/abrirTienda). */
export default function DescargaApp() {
  return (
    <section className="cta" id="app">
      <div className="wrap">
        <div className="cta-box rv">
          <div className="ring" aria-hidden="true" />
          <div className="c">
            <div className="kicker" style={{ margin: "0 auto 26px", background: "rgba(255,255,255,.12)", color: "#fff" }}>Para familias</div>
            <h2 className="display">La escuela de tus hijos en tu celular:{" "}<br /><TextoRota textos={PALABRAS} /></h2>
            <p>Todo en Eskolaria App. Descárgala gratis.</p>
            <div className="stores">
              <a className="store" href={PLAY_STORE} target="_blank" rel="noopener" onClick={abrirTienda}>
                <svg className="i"><use href="#i-google" /></svg><span><small>Disponible en</small><b>Google Play</b></span>
              </a>
              {" "}
              <a className="store" href={APP_STORE} target="_blank" rel="noopener" onClick={abrirTienda}>
                <svg className="i"><use href="#i-apple" /></svg><span><small>Descárgala en el</small><b>App Store</b></span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
