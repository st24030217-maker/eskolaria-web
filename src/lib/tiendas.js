/*
 * Enlaces de descarga de Eskolaria App: la ficha de la app en cada tienda. Todo el sitio los toma de aquí.
 */
export const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.reso.eskolaria';
export const APP_STORE = 'https://apps.apple.com/us/app/eskolaria/id6478946623';

/* Los mismos destinos, pero abriendo la app de la tienda en el teléfono (no su página web).
   Android: intent de Chrome que abre Play Store y, si no estuviera, cae solo en el enlace web. */
export const PLAY_STORE_APP = 'intent://details?id=com.reso.eskolaria#Intent;scheme=market;package=com.android.vending;S.browser_fallback_url=' + encodeURIComponent(PLAY_STORE) + ';end';
export const APP_STORE_APP = 'itms-apps://apps.apple.com/us/app/eskolaria/id6478946623';
