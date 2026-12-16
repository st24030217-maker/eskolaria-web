/* Mockup de laptop hecho con CSS (main.css, .laptop-m): tapa negra con cámara, pantalla
   16:10 y base de aluminio. Lleva adentro lo que le pases (una pantalla animada como
   PantallaErp) o, con "src", una captura recortada desde arriba a la izquierda. */
export default function Laptop({ src, alt, label, children, className = '' }) {
  return (
    <figure className={'laptop-m ' + className} role={label ? 'img' : undefined} aria-label={label}>
      <div className="lm-tapa">
        <span className="lm-camara" aria-hidden="true" />
        <div className="lm-pantalla">{children || <img src={src} alt={alt} />}</div>
      </div>
      <div className="lm-base" aria-hidden="true" />
    </figure>
  );
}
