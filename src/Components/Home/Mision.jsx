/* Misión: debajo de las opiniones (va dentro de Opiniones.jsx).
   Tarjeta en dos columnas: título a la izquierda; a la derecha la primera oración como frase
   principal y la segunda como texto de apoyo, para que no sea un solo bloque largo.
   La tarjeta y el título no se mueven. La frase principal se escribe palabra por palabra
   mientras bajas (--p de .mision lo pone scrollFx; ver FX en HomePage.jsx) y al terminar la
   frase clave se pone roja con su subrayado. Entre la frase y el texto de apoyo va una línea
   elástica que se curva con el cursor (LineaElastica.jsx). Estilos en main.css (.mision-box).
   El id "mision" lo usa el enlace del pie de página. */
import LineaElastica from './LineaElastica';

const partes = [
  ['Transformar la gestión educativa', true],
  ['mediante una plataforma digital moderna, intuitiva y segura que integre procesos académicos, administrativos y de comunicación en un solo espacio.', false],
];

let n = 0;
const bloques = partes.map(([texto, clave]) => ({ clave, palabras: texto.split(' ').map(p => [p, n++]) }));
const total = n;

const palabras = lista => lista.map(([p, i], k) => (
  <span key={i}>{k ? ' ' : ''}<span className="wd" style={{ '--i': i }}>{p}</span></span>
));

export default function Mision() {
  return (
    <div className="mision-box" id="mision">
      <div>
        <h2 className="display">Nuestra <em>misión.</em></h2>
      </div>
      <div className="mision-txt">
        <p className="mision" style={{ '--n': total }}>
          {bloques.map((b, i) => (
            <span key={i}>
              {i ? ' ' : ''}
              {b.clave ? <em>{palabras(b.palabras)}</em> : palabras(b.palabras)}
            </span>
          ))}
        </p>
        <LineaElastica />
        <p>
          Buscamos fortalecer la relación entre escuela, maestros y familias, optimizando el tiempo, mejorando la
          transparencia y contribuyendo al crecimiento académico y económico de las instituciones educativas.
        </p>
      </div>
    </div>
  );
}
