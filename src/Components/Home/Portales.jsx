export default function Portales() {
  return (
    <section className="paper" id="portales">
      <div className="wrap">
        <div className="kicker rv">Un sistema, cuatro portales</div>
        <h2 className="display rv mask">Cada quien entra a{" "}<em>lo suyo.</em></h2>
        <div className="bento">
          <article className="cell c-dir rv tilt">
            <div className="shine" />
            <div>
              <h3>Dirección</h3>
              <p>Visión completa de planteles, niveles, periodos y ciclos con estadísticas y reportes listos.</p>
            </div>
            <div className="tags"><span>Multi-plantel</span><span>Estadísticas</span><span>Reportes directivos</span></div>
            <img className="laptop" src="/assets/capturas/web-difusion-laptop.png" alt="Eskolaria en una laptop: módulo de Difusión con avisos publicados" width="591" height="390" loading="lazy" />
          </article>
          <article className="cell c-adm rv d1 tilt">
            <div className="shine" />
            <div className="ico"><svg className="i"><use href="#i-briefcase" /></svg></div>
            <div>
              <h3>Administración</h3>
              <p>Cobranza, becas, conceptos, gastos y flujo de caja.</p>
            </div>
          </article>
          <article className="cell c-doc rv tilt">
            <div className="shine" />
            <div className="ico"><svg className="i"><use href="#i-pencil" /></svg></div>
            <div>
              <h3>Docentes</h3>
              <p>Calificaciones, pase de lista, planeaciones, tareas y guías.</p>
            </div>
          </article>
          <article className="cell c-pad rv d1 tilt">
            <div className="shine" />
            <div>
              <h3>Padres y tutores</h3>
              <p>Todo lo de sus hijos en un lugar: calificaciones, boletines, tareas, avisos, pagos y sus facturas.</p>
              <div className="tags"><span>Boletines</span><span>Tareas</span><span>Avisos</span><span>Pagos</span></div>
            </div>
            <div className="mini-phone" aria-hidden="true">
              <div>
                <b>Hola, familia</b>{" "}<span className="n"><svg className="i"><use href="#i-bell" /></svg>Junta el viernes</span>{" "}<span>Matemáticas<em>9.4</em></span>{" "}<span>Tarea de Ciencias<em>Mañana</em></span>{" "}<span>Colegiatura<em>Al corriente</em></span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
