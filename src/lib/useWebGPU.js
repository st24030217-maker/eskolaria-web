import { useEffect, useState } from "react";
import { getWebGPUSupport } from "shaders/react";

// true en computadora y tableta (iPad incluido) con WebGPU y sin "reducir movimiento".
// En celular (≤640px) no: ahí los fondos animados se quedan con el color del CSS.
export function useWebGPU() {
  const [activo, setActivo] = useState(false);
  useEffect(() => {
    const sinFondo = "(prefers-reduced-motion: reduce), (max-width: 640px)";
    if (window.matchMedia(sinFondo).matches) return;
    let vivo = true;
    getWebGPUSupport().then(({ supported }) => {
      if (vivo) setActivo(supported);
    });
    return () => {
      vivo = false;
    };
  }, []);
  return [activo, setActivo];
}
