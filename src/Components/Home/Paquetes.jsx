import { paquetes } from '../../Data/paquetes';
import { auraLift } from '../../lib/auraLift';

/* Planes (vive en planes.html). Al elegir, la tarjeta hace el efecto aura-lift y luego abre
   contacto.html con el plan en la dirección, para que el mensaje quede listo. */
export default function Paquetes() {
  const elegir = (e, p) => {
    e.preventDefault();
    const destino = e.currentTarget.href;
    auraLift(e.currentTarget.closest('.plan'), { claro: !p.destacado, ms: 1600 })
      .then(() => { location.href = destino; });
  };

  return (
    <section className="sec bone pag-aparte" id="paquetes">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <h1 className="display">¡Selecciona el paquete que mejor se <em>ajuste a ti!</em></h1>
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
              <a className={'btn ' + (p.destacado ? 'btn-red' : 'btn-line')} href={'contacto.html?plan=' + encodeURIComponent(p.nombre)} onClick={e => elegir(e, p)}>
                Elegir plan {p.corto} <span className="arr">→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
