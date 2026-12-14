import { paquetes } from '../../Data/paquetes';

/* onElegir avisa al formulario de contacto qué plan se eligió, para dejar el mensaje listo */
export default function Paquetes({ onElegir }) {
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
              <a className={'btn ' + (p.destacado ? 'btn-red' : 'btn-line')} href="#contacto" onClick={() => onElegir?.(p.nombre)}>
                Elegir plan {p.corto} <span className="arr">→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
