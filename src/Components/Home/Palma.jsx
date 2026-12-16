import { lazy, Suspense } from 'react';
import AppMovil from './AppMovil';

// el fondo con shader se carga aparte, igual que el de la portada
const FondoPalma = lazy(() => import('./FondoPalma'));

export default function Palma() {
  return (
    <section className="sec" id="palma" style={{ paddingBottom: "0" }}>
      <div className="wrap">
        <div className="palm rv">
          <Suspense fallback={null}><FondoPalma /></Suspense>
          <div>
            <div className="kicker">Eskolaria App</div>
            <h2 className="display">Todo en la palma de tu mano con{" "}<em>Eskolaria App.</em></h2>
            <ul className="checks">
              <li><svg className="i"><use href="#i-check" /></svg>Pagos desde tu celular.</li>
              <li><svg className="i"><use href="#i-check" /></svg>Comunicación de avisos y boletines.</li>
              <li>
                <svg className="i"><use href="#i-check" /></svg>Control escolar que permite gestionar calificaciones, tareas, reportes, etc.
              </li>
              <li><svg className="i"><use href="#i-check" /></svg>Tableros de control de pérdidas y ganancias con Eskolaria App Directivos.</li>
              <li><svg className="i"><use href="#i-check" /></svg>Servicios para gestión de pagos.</li>
            </ul>
          </div>
          <AppMovil />
        </div>
      </div>
    </section>
  );
}
