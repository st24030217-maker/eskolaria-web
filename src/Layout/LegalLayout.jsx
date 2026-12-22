import { useEffect, useRef, useState } from 'react';
import PaginaAparte from './PaginaAparte';

/* Marco de las páginas legales (privacidad.html, terminos.html) con el mismo encabezado y pie de
   la portada. Arma un índice lateral con los h4 del texto y marca el apartado que se está leyendo.
   El texto legal es el mismo que publica eskolaria.com. */
export default function LegalLayout({ titulo, enfasis, subtitulo, fecha, children }) {
  const texto = useRef(null);
  const [indice, setIndice] = useState([]);
  const [activo, setActivo] = useState(null);

  useEffect(() => {
    const hs = [...texto.current.querySelectorAll('h4')];
    hs.forEach((h, i) => { h.id = `apartado-${i + 1}`; });
    setIndice(hs.map(h => ({ id: h.id, texto: h.textContent.replace(/^\d+\.\s*/, '') })));

    // el apartado activo es el último cuyo título ya pasó el primer tercio de la pantalla
    const medir = () => {
      const linea = innerHeight * 0.33;
      let id = hs[0]?.id ?? null;
      for (const h of hs) if (h.getBoundingClientRect().top < linea) id = h.id;
      setActivo(id);
    };
    medir();
    addEventListener('scroll', medir, { passive: true });
    return () => removeEventListener('scroll', medir);
  }, []);

  return (
    <PaginaAparte>
      <section className="sec pag-aparte legal-pag">
        <div className="wrap">
          <div className="sec-head solo">
            <div>
              <h1 className="display">{titulo}{' '}<em>{enfasis}</em></h1>
              {subtitulo && <p className="legal-sub">{subtitulo}</p>}
            </div>
          </div>
          <div className="legal-cuerpo">
            <nav className="legal-indice" aria-label="Apartados">
              <ol>
                {indice.map(a => (
                  <li key={a.id}>
                    <a href={`#${a.id}`} aria-current={a.id === activo ? 'true' : undefined}>{a.texto}</a>
                  </li>
                ))}
              </ol>
              {fecha && <p className="legal-fecha">Última actualización: {fecha}</p>}
            </nav>
            <div ref={texto}>{children}</div>
          </div>
        </div>
      </section>
    </PaginaAparte>
  );
}
