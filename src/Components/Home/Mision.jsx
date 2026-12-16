/* Misión: bloque fijo como "Una escuela. Un sistema." pero al revés. Mientras bajas,
   "Nuestra misión." llega de cerca y borroso y se aleja hasta quedar nítido, sube a
   ser el título y luego el texto se enciende palabra por palabra.
   --q (0 → 1) lo pone scrollFx; las fases están en main.css (.mvz). */
const partes = [
  ['Nuestra misión es', false],
  ['transformar la gestión educativa', true],
  ['mediante una plataforma digital moderna, intuitiva y segura que integre procesos académicos, administrativos y de comunicación en un solo espacio. Buscamos fortalecer la relación entre escuela, maestros y familias, optimizando el tiempo, mejorando la transparencia y contribuyendo al crecimiento académico y económico de las instituciones educativas.', false],
];

let n = 0;
const bloques = partes.map(([texto, resalta]) => ({ resalta, palabras: texto.split(' ').map(p => [p, n++]) }));
const total = n;

const palabras = lista => lista.map(([p, i], k) => (
  <span key={i}>{k ? ' ' : ''}<span className="wd" style={{ '--i': i }}>{p}</span></span>
));

export default function Mision() {
  return (
    <section className="mvz" id="mision" aria-label="Misión de Eskolaria">
      <div className="mvz-pin">
        <h2 className="mvz-t">Nuestra <span>misión.</span></h2>
        <div className="mvz-body">
          <div className="wrap">
            <p className="mision" style={{ '--n': total }}>
              {bloques.map((b, i) => (
                <span key={i}>
                  {i ? ' ' : ''}
                  {b.resalta ? <em>{palabras(b.palabras)}</em> : palabras(b.palabras)}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
