import { useRef, useState } from 'react';
import { preguntas } from '../../Data/preguntas';

/* Preguntas frecuentes con pestañas por perfil (se cambian con clic o con las flechas del teclado).
   Los tres paneles siempre están en la página y solo se ocultan, para que las animaciones de scroll los encuentren. */
export default function Preguntas() {
  const [activa, setActiva] = useState(0);
  const tabs = useRef([]);

  const mover = (e, i) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    const n = (i + d + preguntas.length) % preguntas.length;
    setActiva(n);
    tabs.current[n]?.focus();
  };

  return (
    <section className="sec" id="preguntas-frecuentes">
      <div className="wrap">
        <div className="sec-head solo">
          <div>
            <div className="kicker rv">Preguntas frecuentes</div>
            <h2 className="display">Lo que más nos <em>preguntan.</em></h2>
          </div>
        </div>
        <div className="tabs rv" role="tablist" aria-label="Preguntas por perfil">
          {preguntas.map((g, i) => (
            <button
              key={g.id}
              ref={el => (tabs.current[i] = el)}
              type="button"
              role="tab"
              id={'t-' + g.id}
              aria-controls={'q-' + g.id}
              aria-selected={i === activa}
              tabIndex={i === activa ? 0 : -1}
              onClick={() => setActiva(i)}
              onKeyDown={e => mover(e, i)}
            >
              {g.perfil}
            </button>
          ))}
        </div>
        {preguntas.map((g, i) => (
          <div className="qa" id={'q-' + g.id} role="tabpanel" aria-labelledby={'t-' + g.id} hidden={i !== activa} key={g.id}>
            {g.items.map(([q, a], j) => (
              <details open={j === 0 ? true : undefined} key={q}>
                <summary>{q}<i>+</i></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
