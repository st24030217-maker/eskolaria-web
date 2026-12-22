import { useState } from "react";
import { Shader, MeshGradient, Godrays, FloatingParticles, FilmGrain } from "shaders/react";
import { useWebGPU } from "../../lib/useWebGPU";

/* Fondo de la escena "Todo conectado." (UnaEscuela.jsx): cuando el círculo rojo ya cubrió la
   pantalla, este lienzo lo reemplaza con un rojo líquido que fluye (MeshGradient), rayos de luz
   que salen del logo (Godrays, centrados donde está la órbita: 50 % / 42 %), chispas que flotan
   (FloatingParticles) y un grano fino. Aparece con --m (main.css, .mega-fondo).
   Igual que los otros fondos: se dibuja a media resolución, se carga aparte y sin WebGPU, en
   celular o con "reducir movimiento" queda el rojo del CSS. Fuera de pantalla la librería
   baja solo a 1 cuadro por segundo. */
export default function FondoConectado() {
  const [activo, setActivo] = useWebGPU();
  const [listo, setListo] = useState(false);
  if (!activo) return null;
  return (
    <div className={`mega-fondo${listo ? " on" : ""}`} aria-hidden="true">
      <Shader className="mega-fondo-canvas" toneMapping="neutral" disableTelemetry
        onReady={() => setListo(true)} onUnavailable={() => setActivo(false)}>
        <MeshGradient
          colorSpace="oklab"
          stops={[
            { color: "#9e0029", position: 0 },
            { color: "#d6003a", position: 0.3 },
            { color: "#ff0742", position: 0.6 },
            { color: "#ff3d68", position: 0.85 },
            { color: "#ff7a99", position: 1 },
          ]}
          count={5} smoothness={3} variation={0.35} swirl={0.3} drift={0.5} speed={0.3} seed={11}
        />
        <Godrays center={{ x: 0.5, y: 0.42 }} rayColor="#ffd6e1" density={0.16} intensity={0.32} spotty={0.7} speed={0.25} />
        <FloatingParticles count={110} speed={0.08} angle={90} angleVariance={60} randomness={0.4}
          twinkle={0.9} particleSize={1.2} softness={0.8} shape="dot" particleColor="#ffffff" />
        <FilmGrain strength={0.08} bias={0} />
      </Shader>
    </div>
  );
}
