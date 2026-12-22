// "Todo conectado." letra por letra (main.css, .mega-end): cada letra lleva su índice en --i
// para entrar en cascada, como el Animated Text de Reacticx pero en CSS. La escena entera se
// reproduce sola al llegar a la sección (scrollFx.js mueve --m con el tiempo).
const FRASE = 'Todo conectado.';

export default function UnaEscuela() {
  return (
    <section className="mega" id="mega" aria-label="Una escuela, un sistema">
      <div className="mega-pin">
        <div className="mega-dot" />
        <figure className="mega-foto" aria-hidden="true">
          <img src="/assets/fotos/sala-lectura.jpg" alt="" width="1920" height="1420" loading="lazy" decoding="async" />
        </figure>
        <div className="mega-logo" aria-hidden="true" />
        <h2 className="mega-t">Una escuela.<span>Un sistema.</span></h2>
        <div className="mega-end" aria-label={FRASE}>
          {[...FRASE].map((c, i) => (
            <span key={i} aria-hidden="true" style={{ '--i': i }}>{c === ' ' ? '\u00a0' : c}</span>
          ))}
        </div>
        <p className="mega-credito">
          Foto: <a href="https://commons.wikimedia.org/wiki/File:Statsbiblioteket_l%C3%A6sesalen-2.jpg" target="_blank" rel="noopener noreferrer">Villy Fink Isaksen</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>
        </p>
      </div>
    </section>
  );
}
