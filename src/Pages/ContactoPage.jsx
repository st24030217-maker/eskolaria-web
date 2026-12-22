import PaginaAparte from '../Layout/PaginaAparte';
import Contacto from '../Components/Home/Contacto';

/* Página aparte con el formulario de contacto; se llega desde el menú.
   Si viene de planes.html, ?plan=… deja el mensaje listo con el plan elegido. */
export default function ContactoPage() {
  const plan = new URLSearchParams(location.search).get('plan');
  return (
    <PaginaAparte actual="contacto.html">
      <Contacto plan={plan} />
    </PaginaAparte>
  );
}
