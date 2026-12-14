export default function Beneficios() {
  return (
    <section className="sec dark" id="beneficios">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <div className="kicker rv">Beneficios</div>
            <h2 className="display">Beneficios para los padres de familia con{" "}<em>Eskolaria.</em></h2>
          </div>
          <div className="rv d1" style={{ justifySelf: "end", maxWidth: "460px" }}>
            <p style={{ color: "#B8B8BE", fontSize: "18px", lineHeight: "1.4" }}>La app de Eskolaria permite llevar el control de toda tu escuela desde tu celular.</p>
            <a className="btn btn-red" href="#app" style={{ marginTop: "26px" }}>Descarga la App{" "}<span className="arr">→</span></a>
          </div>
        </div>
        <div className="fgrid five">
          <article className="fcard rv">
            <span className="ico"><svg className="i"><use href="#i-bell" /></svg></span>
            <h3>Comunicación inmediata</h3>
            <p>Acceso rápido y seguro a información académica y administrativa desde una app moderna y fácil de usar.</p>
          </article>
          <article className="fcard rv d1">
            <span className="ico"><svg className="i"><use href="#i-book" /></svg></span>
            <h3>Transparencia y organización</h3>
            <p>Pueden consultar calificaciones, avisos, tareas y eventos en un solo lugar, sin perder información importante.</p>
          </article>
          <article className="fcard rv d2">
            <span className="ico"><svg className="i"><use href="#i-home" /></svg></span>
            <h3>Conexión directa con el colegio</h3>
            <p>Facilita la interacción con maestros y directivos, fortaleciendo la confianza y la colaboración familia-escuela.</p>
          </article>
          <article className="fcard rv">
            <span className="ico"><svg className="i"><use href="#i-zap" /></svg></span>
            <h3>Ahorro de tiempo</h3>
            <p>Menos trámites presenciales, notificaciones en tiempo real y recordatorios automáticos que hacen más ágil la vida escolar.</p>
          </article>
          <article className="fcard rv d1">
            <span className="ico"><svg className="i"><use href="#i-check" /></svg></span>
            <h3>Experiencia digital confiable</h3>
            <p>
              Los padres se benefician al usar una plataforma moderna y en tendencia, alineada con las apps que ya utilizan en su día a día.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
