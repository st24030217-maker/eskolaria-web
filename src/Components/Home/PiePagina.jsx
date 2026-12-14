import { APP_STORE, PLAY_STORE } from '../../lib/tiendas';

export default function PiePagina() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="f-grid">
          <div>
            <img src="/assets/logo-eskolaria-blanco.png" alt="Eskolaria" />
            <p>Plataforma y App Móvil de gestión para servicios escolares.</p>
            <div className="f-stores">
              <a href={APP_STORE} target="_blank" rel="noopener">App Store</a><a href={PLAY_STORE} target="_blank" rel="noopener">Play Store</a>
            </div>
          </div>
          <div>
            <h4>Navegación</h4>
            <ul>
              <li><a href="#inicio">Inicio</a></li>
              <li><a href="#nosotros">Nosotros</a></li>
              <li><a href="#beneficios">Beneficios</a></li>
              <li><a href="#paga-con-eskolaria">Paga con Eskolaria</a></li>
              <li><a href="#preguntas-frecuentes">Preguntas frecuentes</a></li>
              <li><a href="#opiniones">Opiniones</a></li>
            </ul>
          </div>
          <div>
            <h4>Rápida</h4>
            <ul>
              <li><a href="#mision">Misión</a></li>
              <li><a href="#crm">CRM</a></li>
              <li><a href="#palma">EskolariApp</a></li>
              <li><a href="#paquetes">Paquetes</a></li>
              <li><a href="#contacto">Contacto</a></li>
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
          <span>©{" "}{new Date().getFullYear()}{" "}Eskolaria · Desarrollado por RESO Sistemas</span>
          <nav aria-label="Legal"><a href="privacidad.html">Privacidad</a><a href="terminos.html">Términos y condiciones</a></nav>
        </div>
      </div>
    </footer>
  );
}
