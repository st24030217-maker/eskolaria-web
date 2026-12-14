import { useEffect, useRef, useState } from 'react';

/* Menú del celular: se abre con el botón y se cierra al elegir una opción o tocar fuera. */
export function useMenu() {
  const [abierto, setAbierto] = useState(false);
  const nav = useRef(null);
  useEffect(() => {
    if (!abierto) return;
    const fuera = e => { if (!nav.current?.contains(e.target)) setAbierto(false); };
    document.addEventListener('click', fuera);
    return () => document.removeEventListener('click', fuera);
  }, [abierto]);
  return { abierto, setAbierto, nav };
}
