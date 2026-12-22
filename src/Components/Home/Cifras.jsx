import { ecosistema } from '../../Data/ecosistema';

/* Ecosistema Eskolaria: GO, ERP, APP, FOOD y OFF (textos en src/Data/ecosistema.js; estilos en
   src/assets/ecosistema.css). Sin mouse cada tarjeta muestra "Eskolaria", el producto y su logo
   asomándose por la esquina; con el mouse se ensancha, el logo se va y sube la explicación.
   Una luz sigue al mouse (--mx/--my). */

export default function Cifras() {
  const luz = e => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', e.clientX - r.left + 'px');
    e.currentTarget.style.setProperty('--my', e.clientY - r.top + 'px');
  };

  return (
    <section className="facts" aria-label="Ecosistema Eskolaria">
      <div className="wrap eco-grid">
        {ecosistema.map(([producto, texto], i) => (
          <article className={'eco eco-' + producto.toLowerCase() + ' rv' + (i ? ' d' + i : '')} key={producto} onPointerMove={luz} tabIndex={0}>
            <div className="eco-pie">
              <div className="eco-logo" aria-hidden="true">
                <span className="eco-nom">Eskolaria<em>{producto}</em></span><i className="eco-iso" />
              </div>
              <div className="eco-txt">
                <b>{producto}<i>.</i></b>
                <p>{texto}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
