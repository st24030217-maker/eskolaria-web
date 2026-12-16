/* Mockup de la app abierta para "Todo en la palma de tu mano": teléfono inclinado en 3D
   con la pantalla de inicio de Eskolaria App (pago pendiente, accesos y calificaciones)
   y tarjetas que flotan fuera de él. Distinto a propósito del celular de la portada,
   que es la pantalla de bloqueo de frente. Las barras de calificación se llenan con
   el avance de la sección (--p, que scrollFx pone en .palm). */
const accesos = [
  ['i-chart', 'Califica­ciones'],
  ['i-bell', 'Avisos'],
  ['i-pencil', 'Tareas'],
  ['i-card', 'Pagos'],
];

const calificaciones = [
  ['Matemáticas', '9.5', .95],
  ['Español', '9.0', .9],
  ['Ciencias', '8.8', .88],
];

const Icono = ({ id }) => <svg className="i"><use href={'#' + id} /></svg>;

export default function AppMovil() {
  return (
    <div className="appm" role="img" aria-label="Eskolaria App abierta en el celular: colegiatura por pagar, accesos a calificaciones, avisos, tareas y pagos, y las últimas calificaciones">
      <div className="appm-in" aria-hidden="true">
        <div className="appm-glow" />
        <div className="appm-phone">
          <div className="appm-screen">
            <div className="appm-status"><span>9:41</span><i /><span>100%</span></div>
            <div className="appm-top">
              <span className="appm-logo"><img src="/assets/isotipo.png" alt="" /></span>
              <div><small>Hola,</small><b>Mariana</b></div>
              <span className="appm-chip">Sofía · 3.º B</span>
            </div>
            <div className="appm-pay">
              <small>Colegiatura de enero</small>
              <b>$3,450.00</b>
              <span>Vence el 10 de enero</span>
              <em>Pagar</em>
            </div>
            <div className="appm-tiles">
              {accesos.map(([id, texto]) => (
                <span key={id}><i><Icono id={id} /></i>{texto}</span>
              ))}
            </div>
            <div className="appm-grades">
              <p>Últimas calificaciones</p>
              {calificaciones.map(([materia, nota, v]) => (
                <div key={materia} style={{ '--v': v }}>
                  <span>{materia}</span><b>{nota}</b><i />
                </div>
              ))}
            </div>
            <div className="appm-tabs">
              <Icono id="i-home" /><Icono id="i-bell" /><Icono id="i-card" /><Icono id="i-chart" />
            </div>
          </div>
        </div>

        <div className="appm-float f1">
          <i><Icono id="i-bell" /></i>
          <div><b>Aviso de la dirección</b><small>Mañana salida a las 12:00</small></div>
        </div>
        <div className="appm-float f2">
          <i className="ok"><Icono id="i-check" /></i>
          <div><b>Pago recibido</b><small>Colegiatura · $3,450.00</small></div>
        </div>
        <div className="appm-float f3">
          <b>9.5</b><small>Matemáticas<br />2.º parcial</small>
        </div>
      </div>
    </div>
  );
}
