import { useEffect } from 'react';
import { initSite } from '../lib/site';
import { initScrollFx } from '../lib/scrollFx';
import { useHashScroll } from '../lib/useHashScroll';
import Iconos from '../Components/Dia/Iconos';
import BarraProgreso from '../Components/Dia/BarraProgreso';
import IconosHome from '../Components/Home/Iconos';
import Encabezado from '../Components/Home/Encabezado';
import LineaDelDia from '../Components/Dia/LineaDelDia';
import Demo from '../Components/Dia/Demo';
import PiePagina from '../Components/Home/PiePagina';
import BotonArriba from '../Components/BotonArriba';

/* Animaciones de scroll de "Un día con Eskolaria": [selector, efecto, retraso, tramo] */
const FX = [
  ['section:not(.hero):not(.cta):not(.mega) h2.display', 'rise', 0, .8],
  ['section:not(.hero) .kicker', 'wipe', 0, .5],
  ['.day-head > p', 'soft', .05, .7],
  ['.slot', i => (i % 2 ? 'r' : 'l'), 0, .7],
  ['.slot .t', 'zoom', .1, .6],
  ['.cta-box', 'window', 0, 1],
];

export default function DiaPage() {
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
      <IconosHome />
      {/* el mismo menú y pie que el resto del sitio */}
      <Encabezado base="index.html" actual="dia.html" />
      <main>
        <LineaDelDia />
        <Demo />
      </main>
      <PiePagina base="index.html" />
      <BotonArriba conDock />
    </>
  );
}
