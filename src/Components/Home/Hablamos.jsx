import VistaExpandible from "./VistaExpandible";

// Botón flotante de contacto: la píldora "¿Hablamos?" se abre en una tarjeta
// con las formas de contactar que ya usa el sitio (Contacto y PiePagina).
const OPCIONES = [
  { href: "#contacto", icono: "i-userplus", titulo: "Pedir prueba gratis", detalle: "Para escuelas" },
  { href: "tel:+525548144255", icono: "i-phone", titulo: "Llamar", detalle: "+52 554 814 4255" },
  { href: "mailto:hola@eskolaria.com", icono: "i-mail", titulo: "Escribir", detalle: "hola@eskolaria.com" },
  { href: "#app", icono: "i-arrow", titulo: "Descargar la app", detalle: "Para familias" },
];

export default function Hablamos() {
  return (
    <VistaExpandible
      className="hablamos"
      etiqueta="Contactar a Eskolaria"
      colapsada={<><i className="punto" aria-hidden="true" />¿Hablamos?</>}
    >
      <h3>Hablemos</h3>
      <p>Escuela o familia, te respondemos rápido.</p>
      <ul>
        {OPCIONES.map((o) => (
          <li key={o.href}>
            <a href={o.href}>
              <span className="ico"><svg className="i"><use href={"#" + o.icono} /></svg></span>
              <span><b>{o.titulo}</b><small>{o.detalle}</small></span>
            </a>
          </li>
        ))}
      </ul>
    </VistaExpandible>
  );
}
