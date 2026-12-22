export default function Portales() {
  return (
    <section className="paper" id="portales">
      <div className="wrap">
        <h2 className="display rv mask">Cada quien entra a{" "}<em>lo suyo.</em></h2>
        {/* tres portales: Administración (incluye la vista directiva), Docentes y Padres de familia */}
        <div className="bento">
          <article className="cell c-dir rv tilt">
            <div className="shine" />
            <div>
              <h3>Administración</h3>
              <p>Cobranza, becas, gastos y flujo de caja, con la visión completa de planteles, niveles y ciclos, y estadísticas y reportes directivos listos.</p>
            </div>
            <div className="tags"><span>Multi-plantel</span><span>Cobranza y becas</span><span>Reportes directivos</span></div>
            <img className="laptop" src="/assets/capturas/web-difusion-laptop.png" alt="Eskolaria en una laptop: módulo de Difusión con avisos publicados" width="591" height="390" loading="lazy" />
          </article>
          <article className="cell c-doc rv d1 tilt">
            <div className="shine" />
            {/* pase de lista que se va marcando solo (main.css, .doc-lista) */}
            <div className="doc-lista" aria-hidden="true">
              <div className="doc-cab"><b>Pase de lista</b><span>3.° B · Matemáticas</span></div>
              {[['AR', 'Ana Ruiz'], ['DM', 'Diego Mora'], ['VS', 'Valeria Soto']].map(([ini, nombre]) => (
                <div className="doc-fila" key={ini}>
                  <i>{ini}</i><span>{nombre}</span>
                  <em><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></em>
                </div>
              ))}
            </div>
            <div>
              <h3>Docentes</h3>
              <p>Calificaciones, pase de lista, planeaciones, tareas y guías.</p>
            </div>
          </article>
          <article className="cell c-pad rv tilt">
            <div className="shine" />
            <div>
              <h3>Padres de familia</h3>
              <p>Todo lo de sus hijos en un lugar: calificaciones, boletines, tareas, avisos, pagos y sus facturas.</p>
              <div className="tags"><span>Boletines</span><span>Tareas</span><span>Avisos</span><span>Pagos</span></div>
            </div>
            <div className="mini-phone">
              <img src="/assets/capturas/app/app-calificaciones.jpg" alt="Eskolaria App: calificaciones con el promedio general y por materia" width="720" height="1600" loading="lazy" />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
