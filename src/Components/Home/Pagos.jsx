/* Pagos y facturación: el mensaje con los tickets arriba y el detalle de lo que incluye abajo. */
const detalle = [
  ['i-receipt', 'Facturación automática', [
    ['Facturas y recibos automáticos', 'Matrículas, mensualidades, transporte, comedor, etc.'],
    ['Personalización', 'Configura diferentes conceptos de cobro.'],
    ['Recordatorios', 'Envía notificaciones automáticas de fechas de vencimiento.'],
  ]],
  ['i-card', 'Múltiples métodos de pago', [
    ['Pagos en línea', 'Tarjetas de crédito/débito, Apple Pay, OXXO, etc.'],
    ['Pagos presenciales', 'Registro de pagos en efectivo o con terminales POS.'],
    ['Pagos recurrentes', 'Configuración de cobros automáticos (p. ej., mensualidades).'],
  ]],
  ['i-link', 'Integración con otros sistemas', [
    ['Plataformas de gestión escolar', 'Centraliza información con control de asistencia, calificaciones, etc.'],
    ['Contabilidad', 'Exporta datos financieros a software contable (fiscal/financiero).'],
  ]],
  ['i-alert', 'Control de deudas y morosidad', [
    ['Seguimiento de pagos pendientes', 'Identifica estudiantes y familias con pagos atrasados.'],
    ['Generación de reportes', 'Informes detallados de estado de cuentas, deudas y pagos.'],
    ['Aplicación de recargos', 'Permite aplicar intereses por pagos fuera de plazo.'],
  ]],
];

export default function Pagos() {
  return (
    <section className="pay" id="pagos">
      <div className="ghost" id="ghost" aria-hidden="true">cobrado · facturado · cobrado</div>
      <div className="wrap pay-grid">
        <div>
          <div className="kicker rv">Pagos y facturación</div>
          <h2 className="display rv mask">Cobrar ya no es{" "}<span>perseguir.</span></h2>
          <p className="rv d2">
            Las familias pagan como les queda: en línea, con Apple Pay o con referencia en OXXO. Tú ves cada peso reflejado y facturas sin salir del sistema.
          </p>
        </div>
        <div className="tickets">
          <div className="ticket rv">
            <div><small>Colegiatura · Diciembre</small><strong>Pago en línea</strong></div>
            <span className="stamp r">Pagado</span>
          </div>
          <div className="ticket rv d1">
            <div><small>Inscripción próximo ciclo</small><strong>Referencia OXXO</strong></div>
            <span className="stamp k">Generada</span>
          </div>
          <div className="ticket rv d2">
            <div><small>Taller extracurricular</small><strong>Factura CFDI</strong></div>
            <span className="stamp g">Timbrada</span>
          </div>
        </div>
      </div>
      <div className="wrap fgrid two pay-feats">
        {detalle.map(([icono, titulo, puntos], i) => (
          <article className={'fcard rv' + (i % 2 ? ' d1' : '')} key={titulo}>
            <span className="ico"><svg className="i"><use href={'#' + icono} /></svg></span>
            <h3>{titulo}</h3>
            <dl>
              {puntos.map(([dt, dd]) => (
                <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
