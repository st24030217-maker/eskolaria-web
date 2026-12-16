import PaginaAparte from '../Layout/PaginaAparte';
import Preguntas from '../Components/Home/Preguntas';

/* Página aparte con las preguntas frecuentes; se llega desde el menú. */
export default function PreguntasPage() {
  return (
    <PaginaAparte actual="preguntas.html">
      <Preguntas />
    </PaginaAparte>
  );
}
