import { useEffect, useState } from "react";
import { getWebGPUSupport } from "shaders/react";

// true solo si el navegador tiene WebGPU y el usuario no pidió reducir movimiento.
// Los fondos animados del hero se montan únicamente con esto en true.
export function useWebGPU() {
  const [activo, setActivo] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
