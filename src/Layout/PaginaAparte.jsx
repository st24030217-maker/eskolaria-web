import { useEffect } from 'react';
import { initSite } from '../lib/site';
import Iconos from '../Components/Home/Iconos';
import Encabezado from '../Components/Home/Encabezado';
import PiePagina from '../Components/Home/PiePagina';
import BotonArriba from '../Components/BotonArriba';

/* Plantilla de las secciones que viven en su propia página y se abren desde el menú
   (preguntas.html): encabezado y pie de la portada con sus anclas
   apuntando a index.html; "actual" marca la página en el menú. */
export default function PaginaAparte({ actual, children }) {
  useEffect(() => initSite(), []);

  return (
    <>
      <Iconos />
      <Encabezado base="index.html" actual={actual} />
      <main>{children}</main>
      <PiePagina base="index.html" />
      <BotonArriba conDock />
    </>
  );
}
