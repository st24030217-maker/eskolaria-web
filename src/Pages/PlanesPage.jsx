import PaginaAparte from '../Layout/PaginaAparte';
import Paquetes from '../Components/Home/Paquetes';

/* Página aparte con los planes; se llega desde el menú. Al elegir uno se abre contacto.html
   con el plan en la dirección para dejar el mensaje listo. */
export default function PlanesPage() {
  return (
    <PaginaAparte actual="planes.html">
      <Paquetes />
    </PaginaAparte>
  );
}
