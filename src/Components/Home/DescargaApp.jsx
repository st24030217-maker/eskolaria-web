export default function DescargaApp() {
  return (
    <section className="cta" id="app">
      <div className="wrap">
        <div className="cta-box rv">
          <div className="ring" aria-hidden="true" />
          <div className="c">
            <div className="kicker" style={{ margin: "0 auto 26px", background: "rgba(255,255,255,.12)", color: "#fff" }}>Nuestra App</div>
            <h2 className="display">Descarga la app Eskolaria y comienza tu prueba{" "}<span>gratuita hoy.</span></h2>
            <p>Calificaciones, avisos, tareas y pagos de tu escuela, desde el celular.</p>
            <div className="stores">
              <a className="store" href="https://play.google.com/store">
                <svg className="i"><use href="#i-google" /></svg><span><small>Disponible en</small><b>Google Play</b></span>
              </a>
              {" "}
              <a className="store" href="https://www.apple.com/store">
                <svg className="i"><use href="#i-apple" /></svg><span><small>Descárgala en el</small><b>App Store</b></span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
