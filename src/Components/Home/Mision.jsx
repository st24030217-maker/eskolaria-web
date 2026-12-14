/* Misión: cada palabra se enciende conforme bajas (efecto fx-words, lee --i y --n). */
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
    <section className="sec bone" id="mision">
      <div className="wrap">
        <div className="kicker rv">Misión de Eskolaria</div>
        <p className="mision rv d1" style={{ '--n': total }}>
          {bloques.map((b, i) => (
            <span key={i}>
              {i ? ' ' : ''}
              {b.resalta ? <em>{palabras(b.palabras)}</em> : palabras(b.palabras)}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
