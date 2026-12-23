import { useEffect, useState } from 'react';

const CORREO = 'hola@eskolaria.com';

/* Contacto (vive en contacto.html): el formulario se manda a /api/contacto (función de Vercel con SMTP)
   y llega a hola@eskolaria.com. plan llega de planes.html (?plan=…) cuando alguien elige uno. */
export default function Contacto({ plan }) {
  const [mensaje, setMensaje] = useState('');
  const [estado, setEstado] = useState('');      // '', 'enviando', 'ok' o 'error'
  const [aviso, setAviso] = useState('');

  useEffect(() => {
    if (plan) setMensaje(m => m || `Hola, me interesa el plan ${plan}. ¿Me pueden dar más información?`);
  }, [plan]);

  const enviar = async e => {
    e.preventDefault();
    if (estado === 'enviando') return;
    const f = e.currentTarget;
    const datos = { nombre: f.elements.name.value.trim(), email: f.elements.email.value.trim(), mensaje: mensaje.trim(), web: f.elements.web.value };
    setEstado('enviando'); setAviso('Enviando tu mensaje…');
    try {
      const r = await fetch('/api/contacto', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || '');
      f.reset(); setMensaje('');
      setEstado('ok'); setAviso('¡Listo! Recibimos tu mensaje y te respondemos pronto.');
    } catch (err) {
      setEstado('error'); setAviso(err.message || `No se pudo enviar. Escríbenos a ${CORREO}.`);
    }
  };

  return (
    <section className="sec pag-aparte" id="contacto">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <h1 className="display">¿Listo para <em>comenzar?</em></h1>
          </div>
          <p className="rv d1">Escríbenos o llámanos y te ayudamos a dar el primer paso con Eskolaria.</p>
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
            <p>¿Tienes dudas sobre Eskolaria o sobre el proceso? Escríbenos y te respondemos.</p>
            <label>Tu nombre<input type="text" name="name" autoComplete="name" placeholder="Escribe aquí tu nombre" required /></label>
            <label>Tu email<input type="email" name="email" autoComplete="email" placeholder="Escribe aquí tu email" required /></label>
            <label className="full">
              Escribe tu mensaje
              <textarea name="message" placeholder="Cuéntanos en qué te podemos ayudar" required value={mensaje} onChange={e => setMensaje(e.target.value)} />
            </label>
            {/* campo trampa para bots: oculto a las personas */}
            <input type="text" name="web" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
            <button type="submit" className="btn" disabled={estado === 'enviando'}>{estado === 'enviando' ? 'Enviando…' : <>Manda tu mensaje <span className="arr">→</span></>}</button>
            <span className="sent" aria-live="polite">{aviso}{estado === 'error' && <> <a href={'mailto:' + CORREO}>Abrir correo</a></>}</span>
          </form>
        </div>
      </div>
    </section>
  );
}
