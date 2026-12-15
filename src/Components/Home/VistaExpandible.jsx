import { useCallback, useEffect, useRef, useState } from "react";

// Versión web de "expandable-view" (reacticx, hecho para React Native): una
// píldora que al tocarla se transforma con efecto de resorte en una tarjeta.
// Los tamaños se pasan como variables CSS (--w1/--h1/--r1 cerrada, --w2/--h2/--r2
// abierta) y la animación vive en main.css (.vx). Se cierra con la X, con Esc o
// tocando fuera.
export default function VistaExpandible({ colapsada, etiqueta, className = "", children }) {
  const [abierta, setAbierta] = useState(false);
  const raiz = useRef(null);
  const pildora = useRef(null);
  const cerrarBtn = useRef(null);

  const cerrar = useCallback(() => {
    setAbierta(false);
    pildora.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!abierta) return;
    cerrarBtn.current?.focus({ preventScroll: true });
    const onKey = (e) => e.key === "Escape" && cerrar();
    const onFuera = (e) => raiz.current && !raiz.current.contains(e.target) && setAbierta(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onFuera);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onFuera);
    };
  }, [abierta, cerrar]);

  return (
    <div ref={raiz} className={`vx${abierta ? " abierta" : ""} ${className}`}>
      <div className="vx-panel" role="dialog" aria-label={etiqueta} aria-hidden={!abierta} inert={abierta ? undefined : ""}>
        <button ref={cerrarBtn} type="button" className="vx-cerrar" aria-label="Cerrar" onClick={cerrar}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        {/* tocar un enlace de la tarjeta también la cierra */}
        <div onClick={(e) => e.target.closest("a") && setAbierta(false)}>{children}</div>
      </div>
      <button
        ref={pildora}
        type="button"
        className="vx-pildora"
        aria-expanded={abierta}
        aria-label={etiqueta}
        tabIndex={abierta ? -1 : 0}
        onClick={() => setAbierta(true)}
      >
        {colapsada}
      </button>
    </div>
  );
}
