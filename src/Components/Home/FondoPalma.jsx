import { useState } from "react";
import { Shader, MeshGradient, RadialGradient, FilmGrain } from "shaders/react";
import { useWebGPU } from "../../lib/useWebGPU";

/* Fondo de la tarjeta "Todo en la palma de tu mano": manchas de rosa a rojo que fluyen
   despacio (MeshGradient), con la izquierda aclarada para que el texto se lea (un radial
   blanco en modo screen: el negro de su orilla no cambia nada) y un grano fino.
   Distinto a propósito de la seda de la portada. Igual que ella: se renderiza a media
   resolución, sin WebGPU / en celular / con "reducir movimiento" queda el rosa del CSS. */
export default function FondoPalma() {
  const [activo, setActivo] = useWebGPU();
  const [listo, setListo] = useState(false);
  if (!activo) return null;
  return (
    <div className={`palm-fondo${listo ? " on" : ""}`} aria-hidden="true">
      <Shader className="palm-fondo-canvas" toneMapping="neutral" disableTelemetry
        onReady={() => setListo(true)} onUnavailable={() => setActivo(false)}>
        <MeshGradient
          colorSpace="oklab"
          stops={[
            { color: "#fff5f8", position: 0 },
            { color: "#ffe3eb", position: 0.3 },
            { color: "#ffc2d2", position: 0.55 },
            { color: "#ff8aa6", position: 0.8 },
            { color: "#ff4d76", position: 1 },
          ]}
          count={6} smoothness={3.2} variation={0.4} swirl={0.25} drift={0.6} speed={0.35} seed={7}
        />
        <RadialGradient blendMode="screen" center={{ x: 0.2, y: 0.5 }} radius={0.75} aspect={0.8} colorSpace="oklab"
          stops={[{ color: "#ffffff", position: 0 }, { color: "#b0a0a4", position: 0.45 }, { color: "#000000", position: 1 }]} />
        <FilmGrain strength={0.12} bias={0} />
      </Shader>
    </div>
  );
}
