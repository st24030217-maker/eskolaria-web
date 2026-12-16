import { opiniones } from '../../Data/opiniones';

// Vive en su propia página (opiniones.html), donde el título es el h1.
export default function Opiniones() {
  return (
    <section className="sec pag-aparte" id="opiniones">
      <div className="wrap">
        <div className="sec-head solo">
          <div>
            <div className="kicker rv">Opiniones</div>
            <h1 className="display">¿Qué dicen nuestros <em>clientes?</em></h1>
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
      </div>
    </section>
  );
}
