import { useEffect, useState } from 'react';

const CORREO = 'hola@eskolaria.com';

/* Contacto sin servidor: el formulario abre el correo con el mensaje listo.
   plan llega desde Paquetes cuando alguien elige uno. */
export default function Contacto({ plan }) {
  const [mensaje, setMensaje] = useState('');
  const [enviado, setEnviado] = useState('');

  useEffect(() => {
    if (plan) setMensaje(m => m || `Hola, me interesa el plan ${plan}. ¿Me pueden dar más información?`);
  }, [plan]);

  const enviar = e => {
    e.preventDefault();
    const f = e.currentTarget, nombre = f.elements.name.value.trim(), email = f.elements.email.value.trim();
    const cuerpo = `${mensaje.trim()}\n\n${nombre}\n${email}`;
    location.href = `mailto:${CORREO}?subject=${encodeURIComponent(`Mensaje de ${nombre} desde eskolaria.com`)}&body=${encodeURIComponent(cuerpo)}`;
    setEnviado('Se abrió tu correo con el mensaje listo para enviar.');
  };

  return (
    <section className="sec" id="contacto">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <div className="kicker rv">Contáctanos</div>
            <h2 className="display">¿Listo para <em>comenzar?</em></h2>
          </div>
          <p className="rv d1">Desde hace tiempo te estamos esperando a que te unas a Eskolaria.</p>
        </div>
        <div className="contact">
          <div className="cinfo">
            <div className="cbox rv">
              <span className="ico"><svg className="i"><use href="#i-pin" /></svg></span>
              <div><small>Nuestra ubicación</small><b>Torreón, Coahuila</b></div>
            </div>
            <div className="cbox rv d1">
              <span className="ico"><svg className="i"><use href="#i-phone" /></svg></span>
              <div>
                <small>Teléfono</small><a href="tel:+525548144255">+52 554 814 4255</a>
                <p>Llama a nuestro soporte ante cualquier problema.</p>
              </div>
            </div>
            <div className="cbox rv d2">
              <span className="ico"><svg className="i"><use href="#i-mail" /></svg></span>
              <div>
                <small>Correo</small><a href={'mailto:' + CORREO}>{CORREO}</a>
                <p>Déjanos tus dudas en nuestro correo.</p>
              </div>
            </div>
          </div>
          <form className="form rv d1" id="contact-form" onSubmit={enviar}>
            <h3>¡Déjanos un mensaje!</h3>
            <p>Ante cualquier duda que tengas durante el proceso, o sobre la información, no dudes en ponerte en contacto con nosotros.</p>
            <label>Tu nombre<input type="text" name="name" autoComplete="name" placeholder="Escribe aquí tu nombre" required /></label>
            <label>Tu email<input type="email" name="email" autoComplete="email" placeholder="Escribe aquí tu email" required /></label>
            <label className="full">
              Escribe tu mensaje
              <textarea name="message" placeholder="Escribe aquí el mensaje que nos quieras dar" required value={mensaje} onChange={e => setMensaje(e.target.value)} />
            </label>
            <button type="submit" className="btn">Manda tu mensaje <span className="arr">→</span></button>
            <span className="sent" aria-live="polite">{enviado}</span>
          </form>
        </div>
      </div>
    </section>
  );
}
