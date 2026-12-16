import PaginaAparte from '../Layout/PaginaAparte';
import Opiniones from '../Components/Home/Opiniones';

/* Página aparte con las opiniones de clientes; se llega desde el menú. */
export default function OpinionesPage() {
  return (
    <PaginaAparte actual="opiniones.html">
      <Opiniones />
    </PaginaAparte>
  );
}
