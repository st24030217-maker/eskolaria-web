export default function Pagos() {
  return (
    <section className="pay" id="pagos">
      <div className="ghost" id="ghost" aria-hidden="true">cobrado · facturado · cobrado</div>
      <div className="wrap pay-grid">
        <div>
          <div className="kicker rv">Pagos y facturación</div>
          <h2 className="display rv mask">Cobrar ya no es{" "}<span>perseguir.</span></h2>
          <p className="rv d2">
            Las familias pagan como les queda: en línea o con referencia en OXXO. Tú ves cada peso reflejado y facturas sin salir del sistema.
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
    </section>
  );
}
