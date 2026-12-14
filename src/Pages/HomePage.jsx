import { useEffect, useState } from 'react';
import { initSite } from '../lib/site';
import { initScrollFx } from '../lib/scrollFx';
import { useHashScroll } from '../lib/useHashScroll';
import Iconos from '../Components/Home/Iconos';
import BarraProgreso from '../Components/Home/BarraProgreso';
import Encabezado from '../Components/Home/Encabezado';
import Portada from '../Components/Home/Portada';
import UnaEscuela from '../Components/Home/UnaEscuela';
import Cifras from '../Components/Home/Cifras';
import Nosotros from '../Components/Home/Nosotros';
import Portales from '../Components/Home/Portales';
import Beneficios from '../Components/Home/Beneficios';
import Pagos from '../Components/Home/Pagos';
import PagaConEskolaria from '../Components/Home/PagaConEskolaria';
import NumerosApp from '../Components/Home/NumerosApp';
import Crm from '../Components/Home/Crm';
import Palma from '../Components/Home/Palma';
import Modulos from '../Components/Home/Modulos';
import Opiniones from '../Components/Home/Opiniones';
import Paquetes from '../Components/Home/Paquetes';
import Preguntas from '../Components/Home/Preguntas';
import Mision from '../Components/Home/Mision';
import DescargaApp from '../Components/Home/DescargaApp';
import Contacto from '../Components/Home/Contacto';
import PiePagina from '../Components/Home/PiePagina';

/* Animaciones de scroll de la portada: [selector, efecto, retraso, tramo] */
const FX = [
  ['section:not(.hero):not(.cta):not(.mega) h2.display', 'rise', 0, .8],
  ['section:not(.hero) .kicker', 'wipe', 0, .5],
  ['.day-head > p, .pay p, .paper > .wrap > p', 'soft', .05, .7],
  ['.fact', i => (i % 2 ? 'r' : 'l'), i => i * .06, .8],
  ['.cell', i => ['l', 'r', 'flip', 'r'][i % 4], i => (i % 2) * .08, .85],
  ['.row', i => (i % 2 ? 'r' : 'l'), i => (i % 2) * .05, .7],
  ['.cta-box', 'window', 0, 1],
  ['.sec-head > p, .sec-head > div.rv, .crm h4', 'soft', .05, .7],
  ['.fcard', i => ['l', 'flip', 'r'][i % 3], i => (i % 3) * .06, .8],
  ['.count', 'pop', i => i * .08, .7],
  ['.crm-item', 'r', i => i * .07, .7],
  ['.palm', 'window', 0, 1],
  ['.checks li', 'slide', i => .15 + i * .03, .5],
  ['.lock', 'lock', 0, .9],
  ['.quote', 'flip', i => i * .08, .8],
  ['.plan', i => (i % 2 ? 'r' : 'l'), 0, .85],
  ['.tabs', 'wipe', 0, .5],
  ['.qa details', 'slide', i => i * .04, .6],
  ['.cbox', 'l', i => i * .06, .7],
  ['.form', 'r', 0, .8],
  ['.mision', 'words', 0, 1.15],
];

export default function HomePage() {
  const [plan, setPlan] = useState(null);

  useEffect(() => {
    const apagarSitio = initSite();
    const apagarFx = initScrollFx(FX);
    return () => { apagarSitio(); apagarFx(); };
  }, []);
  useHashScroll();

  return (
    <>
      <Iconos />
      <BarraProgreso />
      <Encabezado />
      <main>
        <Portada />
        <UnaEscuela />
        <Cifras />
        <Nosotros />
        <Portales />
        <Beneficios />
        <Pagos />
        <PagaConEskolaria />
        <NumerosApp />
        <Crm />
        <Palma />
        <DescargaApp />
        <Modulos />
        <Opiniones />
        <Paquetes onElegir={setPlan} />
        <Preguntas />
        <Mision />
        <Contacto plan={plan} />
      </main>
      <PiePagina />
    </>
  );
}
