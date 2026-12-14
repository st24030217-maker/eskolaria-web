import { modulos } from '../../Data/modulos';

export default function Modulos() {
  return (
    <section className="index" id="modulos">
      <div className="wrap">
        <div className="kicker rv">Índice de módulos</div>
        <h2 className="display rv mask">Todo lo que opera<br />tu escuela.</h2>
        <div className="rows">
          {modulos.map(([nombre, detalle], i) => (
            <div className={'row rv' + (i % 2 ? ' d1' : '')} tabIndex="0" key={nombre}>
              <span className="n">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{nombre}</h3>
                <p>{detalle}</p>
              </div>
              <svg className="i go"><use href="#i-arrow" /></svg>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
