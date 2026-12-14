export default function PagaConEskolaria() {
  return (
    <section className="sec bone" id="paga-con-eskolaria">
      <div className="wrap">
        <div className="sec-head solo">
          <div>
            <div className="kicker rv">Paga con EskolariApp</div>
            <h2 className="display">Paga todo con{" "}<em>Eskolaria.</em></h2>
          </div>
        </div>
        <div className="fgrid two">
          <article className="fcard rv">
            <span className="ico"><svg className="i"><use href="#i-receipt" /></svg></span>
            <h3>Facturación automática</h3>
            <dl>
              <div>
                <dt>Facturas y recibos automáticos</dt>
                <dd>Matrículas, mensualidades, transporte, comedor, etc.</dd>
              </div>
              <div>
                <dt>Personalización</dt>
                <dd>Configura diferentes conceptos de cobro.</dd>
              </div>
              <div>
                <dt>Recordatorios</dt>
                <dd>Envía notificaciones automáticas de fechas de vencimiento.</dd>
              </div>
            </dl>
          </article>
          <article className="fcard rv d1">
            <span className="ico"><svg className="i"><use href="#i-card" /></svg></span>
            <h3>Múltiples métodos de pago</h3>
            <dl>
              <div>
                <dt>Pagos en línea</dt>
                <dd>Tarjetas de crédito/débito, OXXO, etc.</dd>
              </div>
              <div>
                <dt>Pagos presenciales</dt>
                <dd>Registro de pagos en efectivo o con terminales POS.</dd>
              </div>
              <div>
                <dt>Pagos recurrentes</dt>
                <dd>Configuración de cobros automáticos (p. ej., mensualidades).</dd>
              </div>
            </dl>
          </article>
          <article className="fcard rv">
            <span className="ico"><svg className="i"><use href="#i-link" /></svg></span>
            <h3>Integración con otros sistemas</h3>
            <dl>
              <div>
                <dt>Plataformas de gestión escolar</dt>
                <dd>Centraliza información con control de asistencia, calificaciones, etc.</dd>
              </div>
              <div>
                <dt>Contabilidad</dt>
                <dd>Exporta datos financieros a software contable (fiscal/financiero).</dd>
              </div>
            </dl>
          </article>
          <article className="fcard rv d1">
            <span className="ico"><svg className="i"><use href="#i-alert" /></svg></span>
            <h3>Control de deudas y morosidad</h3>
            <dl>
              <div>
                <dt>Seguimiento de pagos pendientes</dt>
                <dd>Identifica estudiantes y familias con pagos atrasados.</dd>
              </div>
              <div>
                <dt>Generación de reportes</dt>
                <dd>Informes detallados de estado de cuentas, deudas y pagos.</dd>
              </div>
              <div>
                <dt>Aplicación de recargos</dt>
                <dd>Permite aplicar intereses por pagos fuera de plazo.</dd>
              </div>
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}
