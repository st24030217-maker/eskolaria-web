import { quieto } from '../../lib/movimiento';
import { useEffect, useRef, useState } from 'react';

// Palabra que rota dentro de una pastilla (movimiento de animated-text de reacticx):
// las letras de la nueva entran de izquierda a derecha, desenfocadas y pequeñas, con
// rebote; las de la anterior salen hacia arriba girando y se desenfocan. El ancho de la
// pastilla se ajusta a cada palabra. Solo rota mientras se ve en pantalla y no rota
// con "reducir movimiento". Los lectores de pantalla leen la lista completa.
export default function TextoRota({ textos, intervalo = 2000 }) {
  const [estado, setEstado] = useState({ actual: 0, anterior: null, vuelta: 0 });
  const [ancho, setAncho] = useState();
  const caja = useRef(null);
  const palabra = useRef(null);

  useEffect(() => {
    if (quieto()) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(caja.current);
    const t = setInterval(() => {
      if (!visible || document.hidden) return;
      setEstado(s => ({ actual: (s.actual + 1) % textos.length, anterior: s.actual, vuelta: s.vuelta + 1 }));
    }, intervalo);
    return () => { clearInterval(t); io.disconnect(); };
  }, [textos.length, intervalo]);

  // Mide la palabra que entra (y vuelve a medir si cambia la fuente o el tamaño de pantalla).
  // offsetWidth y no getBoundingClientRect: la tarjeta entra escalada y eso no debe contar.
  useEffect(() => {
    const el = palabra.current;
    const ro = new ResizeObserver(() => setAncho(el.offsetWidth + 1));
    ro.observe(el);
    return () => ro.disconnect();
  }, [estado.vuelta]);

  // Escalonado: 40 ms por letra al entrar, la mitad al salir.
  const letras = (texto, paso) => Array.from(texto).map((c, j) => (
    <span key={j} className="ch" style={{ '--d': `${j * paso}ms` }}>{c}</span>
  ));

  const { actual, anterior, vuelta } = estado;
  // La nueva espera a que salga la anterior (salida de .25s más el escalonado de sus letras).
  const espera = anterior === null ? 0 : 250 + (Array.from(textos[anterior]).length - 1) * 20;
  return (
    <>
      <span className="rota" ref={caja} aria-hidden="true">
        <span className="pista" style={{ width: ancho, transitionDelay: `${espera}ms` }}>
          {anterior !== null && (
            <span key={`s${vuelta}`} className="palabra sale">{letras(textos[anterior], 20)}</span>
          )}
          <span key={vuelta} ref={palabra} className={vuelta ? 'palabra entra' : 'palabra'} style={{ '--espera': `${espera}ms` }}>{letras(textos[actual], 40)}</span>
        </span>
      </span>
      <span className="sr">{textos.join(', ')}</span>
    </>
  );
}
