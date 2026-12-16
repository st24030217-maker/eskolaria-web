import { APP_STORE, PLAY_STORE } from '../../lib/tiendas';
import { abrirTienda } from '../../lib/abrirTienda';

// base: "index.html" cuando el pie está en otra página (las anclas son de la portada).
export default function PiePagina({ base = '' }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="f-grid">
          <div>
            <img src="/assets/logo-eskolaria-blanco.png" alt="Eskolaria" />
            <p>Plataforma y App Móvil de gestión para servicios escolares.</p>
            <div className="f-stores">
              <a href={APP_STORE} target="_blank" rel="noopener" onClick={abrirTienda}>App Store</a><a href={PLAY_STORE} target="_blank" rel="noopener" onClick={abrirTienda}>Play Store</a>
            </div>
          </div>
          <div>
            <h4>Navegación</h4>
            <ul>
              <li><a href={base + "#inicio"}>Inicio</a></li>
              <li><a href={base + "#nosotros"}>Nosotros</a></li>
              <li><a href={base + "#beneficios"}>Beneficios</a></li>
              <li><a href={base + "#pagos"}>Pagos y facturación</a></li>
              <li><a href="preguntas.html">Preguntas frecuentes</a></li>
              <li><a href={base + "#opiniones"}>Opiniones</a></li>
            </ul>
          </div>
          <div>
            <h4>Accesos rápidos</h4>
            <ul>
              <li><a href={base + "#mision"}>Misión</a></li>
              <li><a href={base + "#crm"}>CRM</a></li>
              <li><a href={base + "#palma"}>Eskolaria App</a></li>
              <li><a href={base + "#paquetes"}>Paquetes</a></li>
              <li><a href={base + "#contacto"}>Contacto</a></li>
              <li><a href="dia.html">Un día con Eskolaria</a></li>
            </ul>
          </div>
          <div>
            <h4>Contáctanos</h4>
            <span className="f-big">¿Listo para comenzar?</span>
            <ul>
              <li><a href="mailto:hola@eskolaria.com">hola@eskolaria.com</a></li>
              <li><a href="tel:+525548144255">+52 554 814 4255</a></li>
              <li>Torreón, Coahuila</li>
            </ul>
          </div>
        </div>
        <div className="f-bottom">
          <span>©{" "}{new Date().getFullYear()}{" "}Eskolaria · Desarrollado por Grupo RESO</span>
          <nav aria-label="Legal"><a href="privacidad.html">Privacidad</a><a href="terminos.html">Términos y condiciones</a></nav>
        </div>
      </div>
    </footer>
  );
}
