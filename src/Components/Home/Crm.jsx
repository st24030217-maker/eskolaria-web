export default function Crm() {
  return (
    <section className="sec" id="crm">
      <div className="wrap crm">
        <div className="sec-head">
          <div>
            <div className="kicker rv">Prospecto con Eskolaria</div>
            <h2 className="display">El{" "}<em>CRM</em>{" "}de Eskolaria.</h2>
          </div>
          <p className="rv d1">
            El CRM (Customer Relationship Management) de Eskolaria para escuelas es una herramienta diseñada para gestionar y optimizar las relaciones con los padres de familia, profesores, prospectos y personal administrativo.
          </p>
        </div>
        <div>
          <h4 className="rv">Gestión de prospectos y admisiones</h4>
          <div className="crm-list">
            <div className="crm-item rv">
              <span className="ico"><svg className="i"><use href="#i-userplus" /></svg></span>
              <div>
                <h3>Registro y seguimiento</h3>
                <p>Permite registrar y hacer seguimiento a los potenciales estudiantes interesados en la institución.</p>
              </div>
            </div>
            <div className="crm-item rv d1">
              <span className="ico"><svg className="i"><use href="#i-funnel" /></svg></span>
              <div>
                <h3>Captación de leads</h3>
                <p>Facilita la captación de leads (prospectos) a través de formularios en línea o eventos.</p>
              </div>
            </div>
            <div className="crm-item rv d2">
              <span className="ico"><svg className="i"><use href="#i-zap" /></svg></span>
              <div>
                <h3>Automatización</h3>
                <p>Automatiza el envío de información sobre la escuela, requisitos de admisión y fechas.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
