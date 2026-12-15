import { useEffect, useState } from "react";
import { getWebGPUSupport } from "shaders/react";

// true solo en computadora (no celular ni pantalla táctil), con WebGPU y sin
// "reducir movimiento". Los fondos animados del hero se montan solo con esto en true.
export function useWebGPU() {
  const [activo, setActivo] = useState(false);
  useEffect(() => {
    const sinFondo = "(prefers-reduced-motion: reduce), (max-width: 980px), (pointer: coarse)";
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
