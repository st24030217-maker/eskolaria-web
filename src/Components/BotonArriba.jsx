import { quieto as reducir } from '../lib/movimiento';
import { useEffect, useState } from 'react';
import '../assets/arriba.css';

/* Botón "volver arriba" de todas las páginas: aparece cuando el pie de página entra a la
   pantalla (se mide el último <footer> al hacer scroll, porque cada opinión también usa <footer>)
   y sube con desplazamiento suave, o de golpe con "reducir movimiento". */
export default function BotonArriba({ conDock = false }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const pies = document.querySelectorAll('footer');
    const pie = pies[pies.length - 1];
    if (!pie) return;
    // medir es barato y React no redibuja si el valor no cambia
    const revisa = () => setVisible(pie.getBoundingClientRect().top < innerHeight + 120);
    revisa();
    addEventListener('scroll', revisa, { passive: true });
    addEventListener('resize', revisa);
    return () => {
      removeEventListener('scroll', revisa);
      removeEventListener('resize', revisa);
    };
  }, []);

  const subir = () => {
    const quieto = reducir();
    window.scrollTo({ top: 0, behavior: quieto ? 'auto' : 'smooth' });
  };

  return (
    <button type="button" className={'arriba' + (conDock ? ' con-dock' : '') + (visible ? ' on' : '')} onClick={subir}
      aria-label="Volver arriba" tabIndex={visible ? 0 : -1} aria-hidden={!visible}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      <span>Arriba</span>
    </button>
  );
}
