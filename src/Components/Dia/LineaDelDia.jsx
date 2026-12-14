export default function LineaDelDia() {
  return (
    <section className="day day-page" id="dia">
      <div className="wrap">
        <div className="day-head">
          <div>
            <div className="kicker rv">Un día con Eskolaria</div>
            <h2 className="display rv mask">De la campana<br />a la cena.</h2>
          </div>
          <p className="rv d2">
            Así se ve un día normal cuando toda la escuela trabaja sobre el mismo sistema. Cada persona ve lo suyo y nadie captura lo mismo dos veces.
          </p>
        </div>
        <div className="timeline" id="timeline">
          <div className="rail" aria-hidden="true"><i id="rail" /></div>
          <div className="slot rv" data-from="6" data-to="8">
            <div className="t">07:30</div>
            <h3>Entrada y pase de lista</h3>
            <p>Control de accesos en puertas, roles de guardia y asistencia por grupo desde el primer minuto.</p>
            <div className="who"><svg className="i"><use href="#i-door" /></svg></div>
          </div>
          <div className="slot rv" data-from="8" data-to="11">
            <div className="t">09:00</div>
            <h3>Clases en marcha</h3>
            <p>Los docentes suben planeaciones, tareas y guías, y registran reportes de conducta.</p>
            <div className="who"><svg className="i"><use href="#i-book" /></svg></div>
          </div>
          <div className="slot rv" data-from="11" data-to="13">
            <div className="t">11:00</div>
            <h3>Llega un prospecto</h3>
            <p>Admisiones registra el contacto, asigna promotor y le da seguimiento hasta inscribirlo.</p>
            <div className="who"><svg className="i"><use href="#i-userplus" /></svg></div>
          </div>
          <div className="slot rv" data-from="13" data-to="15">
            <div className="t">13:00</div>
            <h3>Pagos que se concilian solos</h3>
            <p>Una mamá paga la colegiatura en OXXO y el estado de cuenta se actualiza sin capturas manuales.</p>
            <div className="who"><svg className="i"><use href="#i-card" /></svg></div>
          </div>
          <div className="slot rv" data-from="15" data-to="18">
            <div className="t">16:00</div>
            <h3>Factura emitida</h3>
            <p>Facturación CFDI para padres, facturas globales, corte de caja y registro de gastos.</p>
            <div className="who"><svg className="i"><use href="#i-receipt" /></svg></div>
          </div>
          <div className="slot rv" data-from="18" data-to="21">
            <div className="t">19:00</div>
            <h3>Las familias se ponen al día</h3>
            <p>Desde su portal, padres y tutores ven calificaciones, tareas, avisos y su estado de cuenta.</p>
            <div className="who"><svg className="i"><use href="#i-home" /></svg></div>
          </div>
          <div className="slot rv" data-from="21" data-to="24">
            <div className="t">21:00</div>
            <h3>Dirección cierra el día</h3>
            <p>Reportes directivos, escolares y administrativos de todos los planteles en una sola vista.</p>
            <div className="who"><svg className="i"><use href="#i-chart" /></svg></div>
          </div>
        </div>
      </div>
    </section>
  );
}
