import { paquetes } from '../../Data/paquetes';
import { auraLift } from '../../lib/auraLift';

/* onElegir avisa al formulario de contacto qué plan se eligió, para dejar el mensaje listo.
   Al elegir, la tarjeta hace el efecto aura-lift y luego baja al formulario. */
export default function Paquetes({ onElegir }) {
  const elegir = (e, p) => {
    e.preventDefault();
    onElegir?.(p.nombre);
    auraLift(e.currentTarget.closest('.plan'), { claro: !p.destacado, ms: 1600 })
      .then(() => {
        // scrollIntoView y no location.hash: si la dirección ya dice #contacto, el hash no movería nada
        document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
        history.replaceState(null, '', '#contacto');
      });
  };

  return (
    <section className="sec bone" id="paquetes">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <div className="kicker rv">Nuestros paquetes</div>
            <h2 className="display">¡Selecciona el paquete que mejor se <em>ajuste a ti!</em></h2>
          </div>
          <p className="rv d1">Contamos con planes flexibles pensados para diferentes necesidades.</p>
        </div>
        <div className="plans">
          {paquetes.map((p, i) => (
            <article className={'plan' + (p.destacado ? ' pro' : '') + ' rv' + (i ? ' d1' : '')} key={p.nombre}>
              <span className="tag">{p.nombre}</span>
              <div className="price">${p.precio}<small>MXN / por alumno</small></div>
              <p>{p.descripcion}</p>
              <ul>
                {p.funciones.map(f => <li key={f}><svg className="i"><use href="#i-check" /></svg>{f}</li>)}
              </ul>
              <a className={'btn ' + (p.destacado ? 'btn-red' : 'btn-line')} href="#contacto" onClick={e => elegir(e, p)}>
                Elegir plan {p.corto} <span className="arr">→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
