/* Versión web de aura-lift (reacticx): al elegir algo, la tarjeta "se levanta" (sube y se
   estira un poco desde abajo), la recorren de abajo hacia arriba tres auras de color, sale
   un anillo de luz desde el centro de abajo y la parte baja se desenfoca un instante.
   Todo sube y regresa en una curva (como el sin(progreso·π) del original).
   Devuelve una promesa que se cumple a "ms" (antes del final) para seguir con la acción
   mientras el efecto termina. Con "reducir movimiento" no anima y se cumple al momento. */
const DURA = 2400;

export function auraLift(tarjeta, { ms = 1200, claro = false } = {}) {
  if (!tarjeta || matchMedia('(prefers-reduced-motion: reduce)').matches) return Promise.resolve();
  tarjeta.querySelector(':scope > .aura')?.remove();

  const capa = document.createElement('div');
  capa.className = 'aura' + (claro ? ' claro' : '');
  capa.setAttribute('aria-hidden', 'true');
  capa.innerHTML = '<i class="aura-desenfoque"></i><i class="aura-b b1"></i><i class="aura-b b2"></i><i class="aura-b b3"></i><i class="aura-anillo"></i>';
  tarjeta.appendChild(capa);

  const curva = { duration: DURA, easing: 'cubic-bezier(.45,0,.55,1)' };
  tarjeta.animate(
    [
      { transform: 'none', transformOrigin: '50% 100%' },
      { transform: 'translateY(-10px) scaleY(1.018)', transformOrigin: '50% 100%', offset: .5 },
      { transform: 'none', transformOrigin: '50% 100%' },
    ],
    curva,
  );
  capa.querySelector('.aura-desenfoque').animate([{ opacity: 0 }, { opacity: 1, offset: .5 }, { opacity: 0 }], curva);
  // las tres auras suben a distinta altura (en el original: −0.4, −0.3 y −0.2 de desfase) y regresan
  [['.b1', -150], ['.b2', -125], ['.b3', -100]].forEach(([sel, y]) => {
    capa.querySelector(sel).animate(
      [{ translate: '-50% 40%', opacity: 0 }, { translate: `-50% ${y}%`, opacity: 1, offset: .5 }, { translate: '-50% 40%', opacity: 0 }],
      curva,
    );
  });
  capa.querySelector('.aura-anillo').animate(
    [{ scale: '0', opacity: 0 }, { scale: '1', opacity: 1, offset: .45 }, { scale: '1.6', opacity: 0 }],
    { duration: DURA, easing: 'cubic-bezier(.2,.7,.3,1)' },
  ).finished.then(() => capa.remove(), () => capa.remove());

  return new Promise(r => setTimeout(r, ms));
}
