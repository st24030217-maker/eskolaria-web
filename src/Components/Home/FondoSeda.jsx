import { useState } from "react";
import { Shader, Satin, RadialGradient } from "shaders/react";
import { useWebGPU } from "../../lib/useWebGPU";

// Fondo claro del hero: seda perlada que se tiñe de rosa detrás del producto.
// Diseñado en el editor de Shaders (id 4758403); aquí va sin el efecto del
// cursor (Liquify), que agregaba una pasada de GPU y hacía lenta la página.
// Sin WebGPU, en celular o con "reducir movimiento" el hero queda blanco.
export default function FondoSeda() {
  const [activo, setActivo] = useWebGPU();
  const [listo, setListo] = useState(false);
  if (!activo) return null;

  return (
    <div className={`hero-fondo${listo ? " on" : ""}`} aria-hidden="true">
      {/* El canvas se dibuja a 1/3 de resolución y se escala al triple con CSS:
          la seda es suave, casi no se nota, y cuesta ~9 veces menos GPU. */}
      <Shader
        className="hero-fondo-canvas"
        toneMapping="neutral"
        disableTelemetry
        onReady={() => setListo(true)}
        onUnavailable={() => setActivo(false)}
      >
        <Satin
          color="#eef1f1"
          highlightColor="#ffffff"
          foldCount={4}
          foldDepth={0.75}
          foldDirection={70}
          foldWidth={0.26}
          fiberAngle={70}
          pinning={0.15}
          gloss={0.8}
          sheen={0.6}
          bloom={0.45}
          fill={0.45}
          breeze={0.45}
          speed={0.5}
          weave={0}
        />
        <RadialGradient
          blendMode="multiply"
          center={{ x: 0.68, y: 0.55 }}
          radius={0.8}
          aspect={1.2}
          colorSpace="oklch"
          stops={[
            { color: "#ffb3c6", position: 0 },
            { color: "#ffe3eb", position: 0.55 },
            { color: "#ffffff", position: 1 },
          ]}
        />      </Shader>
    </div>
  );
}
