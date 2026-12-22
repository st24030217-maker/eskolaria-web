import { useEffect } from 'react';
import { initSite } from '../lib/site';
import { initScrollFx } from '../lib/scrollFx';
import { useHashScroll } from '../lib/useHashScroll';
import Iconos from '../Components/Home/Iconos';
import Encabezado from '../Components/Home/Encabezado';
import Recorrido from '../Components/Home/Recorrido';
import Cifras from '../Components/Home/Cifras';
import Nosotros from '../Components/Home/Nosotros';
import Portales from '../Components/Home/Portales';
import Beneficios from '../Components/Home/Beneficios';
import Pagos from '../Components/Home/Pagos';
import NumerosApp from '../Components/Home/NumerosApp';
import Crm from '../Components/Home/Crm';
import Palma from '../Components/Home/Palma';
import Opiniones from '../Components/Home/Opiniones';
import DescargaApp from '../Components/Home/DescargaApp';
import PiePagina from '../Components/Home/PiePagina';
import BotonArriba from '../Components/BotonArriba';

/* Animaciones de scroll de la portada: [selector, efecto, retraso, tramo].
   La misión (.mision-box) lleva las suyas al final de la lista y su título no se anima,
   por eso se excluye de la primera. */
const FX = [
  ['section:not(.hero):not(.cta):not(.mega):not(.rec) h2.display:not(.mision-box *)', 'rise', 0, .8],
  ['.day-head > p, .pay-grid p, .paper > .wrap > p', 'soft', .05, .7],
  ['.eco', i => (i % 2 ? 'r' : 'l'), i => i * .06, .8],
  ['.cell', i => ['l', 'r', 'flip', 'r'][i % 4], i => (i % 2) * .08, .85],
  ['.row', i => (i % 2 ? 'r' : 'l'), i => (i % 2) * .05, .7],
  ['.cta-box', 'window', 0, 1],
  ['.sec-head > p, .sec-head > div.rv, .crm h4', 'soft', .05, .7],
  ['.fcard', i => ['l', 'flip', 'r'][i % 3], i => (i % 3) * .06, .8],
  ['.count', 'pop', i => i * .08, .7],
  ['.crm-item', 'r', i => i * .07, .7],
  ['.palm', 'window', 0, 1],
  ['.checks li', 'slide', i => .15 + i * .03, .5],
  ['.quote', 'flip', i => i * .08, .8],
  ['.plan', i => (i % 2 ? 'r' : 'l'), 0, .85],
  ['.tabs', 'wipe', 0, .5],
  ['.qa details', 'slide', i => i * .04, .6],
  ['.cbox', 'l', i => i * .06, .7],
  ['.form', 'r', 0, .8],
  /* misión: la tarjeta y el título quedan fijos; la frase principal se escribe palabra por
     palabra con su --p (main.css, .mision .wd) y el texto de apoyo aparece al final */
  ['.mision', 'escribe', .05, 1.35],
  ['.mision-txt > p:not(.mision)', 'fade', .45, .5],
];

export default function HomePage() {
  useEffect(() => {
    const apagarSitio = initSite();
    const apagarFx = initScrollFx(FX);
    return () => { apagarSitio(); apagarFx(); };
  }, []);
  useHashScroll();

  return (
    <>
      <Iconos />
      <Encabezado />
      <main>
        <Recorrido />
        <Cifras />
        <Nosotros />
        <Portales />
        <Beneficios />
        <Palma />
        <Pagos />
        <Crm />
        <NumerosApp />
        <Opiniones />
        <DescargaApp />
      </main>
      <PiePagina />
      <BotonArriba conDock />
    </>
  );
}
