import { opiniones } from '../../Data/opiniones';
import Mision from './Mision';

// Sección de la portada, antes de los paquetes. Abajo de las opiniones va la misión.
export default function Opiniones() {
  return (
    <section className="sec" id="opiniones">
      <div className="wrap">
        <div className="sec-head solo">
          <div>
            <h2 className="display">¿Qué dicen nuestros <em>clientes?</em></h2>
          </div>
        </div>
        <div className="quotes">
          {opiniones.map((o, i) => (
            <figure className={'quote rv' + (i ? ' d' + i : '')} key={o.nombre}>
              <span className="stars" aria-label="5 de 5">★★★★★</span>
              <blockquote>“{o.texto}”</blockquote>
              <footer>
                <span className="av">{o.iniciales}</span>
                <div><b>{o.nombre}</b><span>{o.rol}</span></div>
              </footer>
            </figure>
          ))}
        </div>
        <Mision />
      </div>
    </section>
  );
}
