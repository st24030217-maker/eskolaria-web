/* Al tocar "Google Play" o "App Store": la tarjeta de descarga hace el efecto aura y al
   terminar se abre la tienda que corresponde al teléfono, en su app (no en una página):
   - iPhone / iPad → App Store; Android → Play Store, sin importar qué botón se tocó.
   - En Android, si no hubiera Play Store, Chrome abre solo el enlace web (intent con respaldo).
   - En computadora no hay app de tienda: se abre el enlace del botón en otra pestaña.
   Con Ctrl/⌘/Shift o clic medio se respeta el enlace normal. */
import { auraLift } from './auraLift';
import { PLAY_STORE_APP, APP_STORE_APP } from './tiendas';

const esIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent)
  // iPadOS se presenta como Mac, pero con pantalla táctil
  || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const esAndroid = () => /Android/i.test(navigator.userAgent);

let enCurso = false;

export function abrirTienda(e) {
  if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault();
  if (enCurso) return;
  enCurso = true;

  const a = e.currentTarget;
  const ios = esIOS(), android = esAndroid();

  auraLift(a.closest('.cta-box')).then(() => {
    enCurso = false;
    if (!ios && !android) { window.open(a.href, '_blank', 'noopener'); return; }

    location.href = ios ? APP_STORE_APP : PLAY_STORE_APP;
  });
}
