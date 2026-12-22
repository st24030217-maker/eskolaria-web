import { useEffect, useState } from "react";
import { getWebGPUSupport } from "shaders/react";
import { esLigero, quieto } from "./movimiento";

// true en computadora y tableta (iPad incluido) con WebGPU y sin "reducir movimiento".
// En celular (≤640px) no: ahí los fondos animados se quedan con el color del CSS.
export function useWebGPU() {
  const [activo, setActivo] = useState(false);
  useEffect(() => {
    if (quieto() || esLigero() || window.matchMedia("(max-width: 640px)").matches) return;
    let vivo = true;
    getWebGPUSupport().then(({ supported }) => {
      if (vivo && !esLigero()) setActivo(supported);
    });
    // si la computadora resulta lenta (movimiento.js), el fondo se quita para no entrecortar lo demás
    const apaga = () => setActivo(false);
    addEventListener("eskolaria:ligero", apaga);
    return () => {
      vivo = false;
      removeEventListener("eskolaria:ligero", apaga);
    };
  }, []);
  return [activo, setActivo];
}
