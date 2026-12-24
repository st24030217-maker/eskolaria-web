/*
 * Plantilla del correo que llega a hola@eskolaria.com cuando alguien escribe en contacto.html.
 * HTML de correo: tablas y estilos en línea (Gmail, Outlook y Apple Mail ignoran <style> externos y flex).
 * Los archivos de api/ que empiezan con _ no son funciones: Vercel no los publica como ruta.
 */
const ROJO = '#FF0742', ROSA = '#FFE3EB', TINTA = '#003746', GRIS = '#5B6B70', LINEA = '#E6E6E4', FONDO = '#F4F1EE';
const FUENTE = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const iniciales = n => n.split(/\s+/).filter(Boolean).slice(0, 2).map(p => p[0].toUpperCase()).join('') || '?';

export function plantilla({ nombre, email, mensaje, cid }) {
  const fecha = new Intl.DateTimeFormat('es-MX', { dateStyle: 'full', timeStyle: 'short', timeZone: 'America/Monterrey' }).format(new Date());
  const primerNombre = nombre.split(/\s+/)[0];
  const asunto = `Re: tu mensaje a Eskolaria`;
  const responder = esc(`mailto:${email.replace(/[?&#]/g, encodeURIComponent)}?subject=${encodeURIComponent(asunto)}`);
  const cuerpo = esc(mensaje).replace(/\r?\n/g, '<br>');
  const resumen = esc(mensaje.replace(/\s+/g, ' ').slice(0, 110));
  const palabras = mensaje.trim().split(/\s+/).length;

  const html = `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only">
<title>Nuevo mensaje de ${esc(nombre)}</title></head>
<body style="margin:0;padding:0;background:${FONDO};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${FONDO}">${resumen}&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${FONDO}">
<tr><td align="center" style="padding:32px 16px">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px">

    <!-- encabezado rojo con el logo -->
    <tr><td style="background:${ROJO};border-radius:24px 24px 0 0;padding:34px 40px 30px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
        <td valign="middle"><img src="cid:${cid}" width="150" height="38" alt="eskolaria" style="display:block;border:0;width:150px;height:auto"></td>
        <td valign="middle" align="right" style="font-family:${FUENTE};font-size:13px;color:#FFFFFF;opacity:.9">Formulario de contacto</td>
      </tr></table>
    </td></tr>

    <!-- tarjeta blanca -->
    <tr><td style="background:#FFFFFF;padding:44px 40px 12px">
      <p style="margin:0 0 10px;font-family:${FUENTE};font-size:14px;font-weight:600;color:${ROJO}">Nuevo mensaje</p>
      <h1 style="margin:0;font-family:${FUENTE};font-size:34px;line-height:1.12;font-weight:600;letter-spacing:-.02em;color:${TINTA}">${esc(primerNombre)} quiere saber más de&nbsp;<span style="color:${ROJO}">Eskolaria.</span></h1>
      <p style="margin:14px 0 0;font-family:${FUENTE};font-size:15px;line-height:1.5;color:${GRIS}">Llegó desde el sitio el ${esc(fecha.replace(/\.$/, ''))}.</p>
    </td></tr>

    <!-- quién escribe -->
    <tr><td style="background:#FFFFFF;padding:24px 40px 8px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${LINEA};border-radius:18px">
        <tr><td style="padding:18px 20px">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
            <td valign="middle" width="52" style="width:52px">
              <div style="width:52px;height:52px;line-height:52px;border-radius:26px;background:${ROSA};color:${ROJO};font-family:${FUENTE};font-size:18px;font-weight:700;text-align:center">${esc(iniciales(nombre))}</div>
            </td>
            <td valign="middle" style="padding-left:16px">
              <p style="margin:0;font-family:${FUENTE};font-size:17px;font-weight:600;color:${TINTA}">${esc(nombre)}</p>
              <p style="margin:3px 0 0;font-family:${FUENTE};font-size:15px"><a href="mailto:${esc(email)}" style="color:${ROJO};text-decoration:none">${esc(email)}</a></p>
            </td>
          </tr></table>
        </td></tr>
      </table>
    </td></tr>

    <!-- el mensaje -->
    <tr><td style="background:#FFFFFF;padding:20px 40px 8px">
      <p style="margin:0 0 10px;font-family:${FUENTE};font-size:13px;color:${GRIS}">Su mensaje (${palabras} ${palabras === 1 ? 'palabra' : 'palabras'})</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
        <td width="4" style="width:4px;background:${ROJO};border-radius:4px"></td>
        <td style="background:#FBF8F6;border-radius:0 16px 16px 0;padding:22px 24px;font-family:${FUENTE};font-size:17px;line-height:1.6;color:${TINTA}">${cuerpo}</td>
      </tr></table>
    </td></tr>

    <!-- botón responder -->
    <tr><td style="background:#FFFFFF;padding:30px 40px 44px;border-radius:0 0 24px 24px">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
        <td align="center" style="background:${ROJO};border-radius:999px">
          <a href="${responder}" style="display:inline-block;padding:16px 30px;font-family:${FUENTE};font-size:16px;font-weight:600;color:#FFFFFF;text-decoration:none">Responder a ${esc(primerNombre)} &rarr;</a>
        </td>
      </tr></table>
      <p style="margin:16px 0 0;font-family:${FUENTE};font-size:14px;line-height:1.5;color:${GRIS}">O responde este correo: le llega directo a ${esc(primerNombre)}.</p>
    </td></tr>

    <!-- pie -->
    <tr><td style="padding:26px 40px 0;font-family:${FUENTE};font-size:12px;line-height:1.6;color:${GRIS};text-align:center">
      <span style="color:${TINTA};font-weight:600">Eskolaria</span> &mdash; Comunicación educativa a través de la tecnología.<br>
      Torreón, Coahuila. Este aviso lo envía el formulario de contacto del sitio.
    </td></tr>

  </table>
</td></tr>
</table>
</body></html>`;

  const text = `Nuevo mensaje desde eskolaria.com\n${fecha}\n\n${nombre} <${email}>\n\n${mensaje}\n\nResponde este correo y le llega directo a ${primerNombre}.`;
  return { html, text, asunto: `${nombre} te escribió desde eskolaria.com` };
}
