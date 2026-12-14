import { useEffect } from 'react';

/* Al llegar con un enlace como index.html#pagos, la sección aún no existe cuando el navegador
   busca el ancla (React la dibuja después). Se baja a ella en cuanto está en la página. */
export function useHashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const el = document.getElementById(id);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'instant', block: 'start' }));
  }, []);
}
