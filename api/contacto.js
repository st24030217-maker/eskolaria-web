/*
 * Función de Vercel: recibe el formulario de contacto (contacto.html) y lo manda por SMTP a hola@eskolaria.com.
 * Los datos del servidor de correo NO van aquí (el repo es público): se ponen en Vercel →
 * Settings → Environment Variables:
 *   SMTP_HOST  mail.eskolaria.com (mejor que la IP 162.240.213.3: así se comprueba el certificado)
 *   SMTP_PORT  587
 *   SMTP_USER  la cuenta que envía, p. ej. info@eskolaria.com (el mensaje siempre llega a hola@)
 *   SMTP_PASS  la contraseña de esa cuenta
 */
import nodemailer from 'nodemailer';
import { plantilla } from './_correo.js';
import { LOGO_BLANCO } from './_logo.js';

const CORREO = 'hola@eskolaria.com';
const limpia = (v, max) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  // campo trampa: las personas no lo ven; si viene lleno es un bot y se descarta sin avisar
  if (body.web) return res.status(200).json({ ok: true });

  const nombre = limpia(body.nombre, 120);
  const email = limpia(body.email, 160);
  const mensaje = String(body.mensaje ?? '').trim().slice(0, 5000);
  if (!nombre || !mensaje || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, error: 'Revisa tu nombre, tu email y tu mensaje.' });
  }

  const { SMTP_HOST, SMTP_PORT = '587', SMTP_USER = CORREO, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_PASS) return res.status(500).json({ ok: false, error: 'El correo no está configurado.' });

  const puerto = Number(SMTP_PORT);
  const transporte = nodemailer.createTransport({
    host: SMTP_HOST,
    port: puerto,
    secure: puerto === 465,        // 465 cifra desde el inicio; 587 sube a TLS con STARTTLS
    requireTLS: puerto === 587,    // nunca mandar la contraseña sin cifrar
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    // con nombre (mail.eskolaria.com) se comprueba el certificado; con la IP no se puede, porque
    // el certificado trae el nombre y no la IP
    tls: { rejectUnauthorized: !/^\d+\.\d+\.\d+\.\d+$/.test(SMTP_HOST) },
  });

  const correo = plantilla({ nombre, email, mensaje, cid: 'logo@eskolaria' });
  try {
    await transporte.sendMail({
      from: `"Sitio Eskolaria" <${SMTP_USER}>`,
      to: CORREO,
      replyTo: { name: nombre, address: email },
      subject: correo.asunto,
      text: correo.text,
      html: correo.html,
      attachments: [{ filename: 'eskolaria.png', content: Buffer.from(LOGO_BLANCO, 'base64'), cid: 'logo@eskolaria', contentDisposition: 'inline' }],
    });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('contacto:', e.message);
    return res.status(502).json({ ok: false, error: 'No se pudo enviar. Escríbenos a ' + CORREO + '.' });
  }
}
