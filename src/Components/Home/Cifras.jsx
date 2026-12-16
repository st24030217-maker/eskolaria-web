export default function Cifras() {
  return (
    <section className="facts" aria-label="Eskolaria en cifras">
      <div className="wrap facts-grid">
        <div className="fact rv">
          <div className="ico"><svg className="i"><use href="#i-home" /></svg></div>
          <div><b>3 portales</b><span>Administración, docentes y padres de familia</span></div>
        </div>
        <div className="fact rv d1">
          <div className="ico"><svg className="i"><use href="#i-chart" /></svg></div>
          <div><b>10 módulos</b><span>De la admisión al reporte directivo</span></div>
        </div>
        <div className="fact rv d2">
          <div className="ico"><svg className="i"><use href="#i-receipt" /></svg></div>
          <div><b>CFDI</b><span>Facturación para padres sin salir del sistema</span></div>
        </div>
        <div className="fact rv d3">
          <div className="ico"><svg className="i"><use href="#i-card" /></svg></div>
          <div><b>Apple Pay y OXXO</b><span>Pagos en línea, con Apple Pay o con referencia</span></div>
        </div>
      </div>
    </section>
  );
}
