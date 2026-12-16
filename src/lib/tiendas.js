/*
 * Enlaces de descarga de Eskolaria App. Todo el sitio los toma de aquí.
 * Por ahora llevan a la búsqueda de "Eskolaria" en cada tienda: cámbialos
 * por la ficha de la app en cuanto la tengas (por ejemplo
 * https://play.google.com/store/apps/details?id=... y https://apps.apple.com/mx/app/...).
 */
export const PLAY_STORE = 'https://play.google.com/store/search?q=Eskolaria&c=apps';
export const APP_STORE = 'https://apps.apple.com/mx/search?term=Eskolaria';

/* Los mismos destinos, pero abriendo la app de la tienda en el teléfono (no su página web).
   Android: intent de Chrome que abre Play Store y, si no estuviera, cae solo en el enlace web.
   Con la ficha de la app serían ...details?id=... e itms-apps://apps.apple.com/mx/app/... */
export const PLAY_STORE_APP = 'intent://search?q=Eskolaria&c=apps#Intent;scheme=market;package=com.android.vending;S.browser_fallback_url=' + encodeURIComponent(PLAY_STORE) + ';end';
export const APP_STORE_APP = 'itms-apps://search.itunes.apple.com/WebObjects/MZSearch.woa/wa/search?media=software&term=Eskolaria';
