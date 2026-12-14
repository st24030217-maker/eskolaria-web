export default function Nosotros() {
  return (
    <section className="sec" id="nosotros">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <div className="kicker rv">Sobre nosotros</div>
            <h2 className="display">Servicios escolares,{" "}<em>integrados.</em></h2>
          </div>
          <p className="rv d1">
            Ofrecemos productos y servicios exclusivos en la integración de servicios escolares. Brindamos nuestros servicios como SaaS (Software as a Service) en toda la República Mexicana.
          </p>
        </div>
        <div className="fgrid">
          <article className="fcard rv">
            <span className="num">01</span>
            <h3>Gestión integral y moderna</h3>
            <p>Facilita la organización de procesos académicos, administrativos y de docentes con una plataforma práctica y fácil de usar.</p>
          </article>
          <article className="fcard rv d1">
            <span className="num">02</span>
            <h3>Comunicación y colaboración</h3>
            <p>
              Mejora la interacción entre directivos, maestros, alumnos y padres de familia, centralizando la información en un solo lugar.
            </p>
          </article>
          <article className="fcard rv d2">
            <span className="num">03</span>
            <h3>Impulso económico</h3>
            <p>Optimiza los recursos del colegio y contribuye al aumento de ingresos gracias a una gestión más eficiente.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
