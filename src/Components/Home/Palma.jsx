import Celular from './Celular';

export default function Palma() {
  return (
    <section className="sec" id="palma" style={{ paddingTop: "0" }}>
      <div className="wrap">
        <div className="palm rv">
          <div>
            <div className="kicker">EskolariApp</div>
            <h2 className="display">Todo en la palma de tu mano con{" "}<em>EskolariApp.</em></h2>
            <ul className="checks">
              <li><svg className="i"><use href="#i-check" /></svg>Pagos desde tu celular.</li>
              <li><svg className="i"><use href="#i-check" /></svg>Comunicación de avisos y boletines.</li>
              <li>
                <svg className="i"><use href="#i-check" /></svg>Control escolar que permite gestionar calificaciones, tareas, reportes, etc.
              </li>
              <li><svg className="i"><use href="#i-check" /></svg>Tableros de control de pérdidas y ganancias con EskolariApp Directivos.</li>
              <li><svg className="i"><use href="#i-check" /></svg>Servicios para gestión de pagos.</li>
              <li><svg className="i"><use href="#i-check" /></svg>Entrega de alumnos con EskolariApp PickUp.</li>
              <li>
                <svg className="i"><use href="#i-check" /></svg>Pide el desayuno de tus hijos sin bajarte del coche con EskolariApp Food.
              </li>
            </ul>
            <a className="btn btn-red" href="#app">Descarga la App{" "}<span className="arr">→</span></a>
          </div>
          <Celular />
        </div>
      </div>
    </section>
  );
}
