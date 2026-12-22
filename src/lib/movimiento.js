/* Movimiento parejo en todas las computadoras.

   1) "Reducir movimiento". Windows lo activa al apagar "Efectos de animación" (Configuración →
      Accesibilidad), y muchas computadoras lo traen así. Antes, con esa opción, todas las transiciones
      duraban 0 s y la página saltaba de golpe. Ahora se ignora para que se vea igual en todos lados.
      Para volver a respetarla, cambia RESPETA_REDUCIR a true: el CSS lo lee como html.quieto.

   2) Modo ligero. Si la computadora no alcanza a dibujar fluido (muchos cuadros lentos al cargar),
      se pone html.ligero: se quitan el fondo de seda (WebGPU) y los desenfoques, que son lo más pesado.
      Las transiciones duran lo mismo, pero ya no se entrecortan. */
export const RESPETA_REDUCIR = false;

const raiz = document.documentElement;
export const quieto = () => RESPETA_REDUCIR && matchMedia('(prefers-reduced-motion: reduce)').matches;
if (quieto()) raiz.classList.add('quieto');

export const esLigero = () => raiz.classList.contains('ligero');
const ponLigero = () => {
  if (esLigero()) return;
  raiz.classList.add('ligero');
  dispatchEvent(new Event('eskolaria:ligero'));
};

// equipos muy modestos: ligero desde el principio
if ((navigator.hardwareConcurrency || 8) <= 2 || (navigator.deviceMemory || 8) <= 2) ponLigero();
else {
  // mide los cuadros de 0.8 s a 3.3 s después de cargar (se salta lo que tarda en arrancar)
  const DESDE = 800, HASTA = 3300;
  const t0 = performance.now();
  let antes = 0, total = 0, lentos = 0;
  const mide = ahora => {
    if (document.visibilityState !== 'visible') { antes = 0; requestAnimationFrame(mide); return; }
    if (ahora - t0 > DESDE && antes) {
      const dt = ahora - antes;
      if (dt < 250) { total++; if (dt > 34) lentos++; }   // >34 ms: menos de 30 cuadros por segundo
    }
    antes = ahora;
    if (ahora - t0 < HASTA) requestAnimationFrame(mide);
    else if (total > 20 && lentos / total > .3) ponLigero();
  };
  requestAnimationFrame(mide);
}
