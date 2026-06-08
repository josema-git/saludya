import { proximaCita } from '../lib/appointments.js'
import { formatearFechaLarga } from '../lib/format.js'

export default function Dashboard({ usuario, ir }) {
  const proxima = proximaCita(usuario.id)

  return (
    <div>
      <h1>Hola, {usuario.nombre} 👋</h1>
      <p className="muted">Este es tu panel en SaludYa.</p>

      {proxima ? (
        <div className="hero-cita mt-3">
          <div className="label">Tu próxima cita</div>
          <h2 style={{ margin: '4px 0' }}>{proxima.medicoNombre}</h2>
          <div>{formatearFechaLarga(proxima.fecha)} · {proxima.hora}</div>
          <div style={{ opacity: .85, fontSize: 14, marginTop: 4 }}>{proxima.sede}</div>
        </div>
      ) : (
        <div className="card mt-3">
          <h3 style={{ marginTop: 0 }}>No tienes citas próximas</h3>
          <p className="muted">Agenda tu primera cita en menos de un minuto.</p>
          <button className="btn btn-primary" onClick={() => ir('agendar')}>Agendar ahora</button>
        </div>
      )}

      <div className="quick">
        <button className="card option" onClick={() => ir('agendar')}>
          <span className="ico">📅</span>
          <span className="ttl">Agendar cita</span>
          <span className="sub">Busca médico y horario</span>
        </button>
        <button className="card option" onClick={() => ir('citas')}>
          <span className="ico">📋</span>
          <span className="ttl">Mis citas</span>
          <span className="sub">Próximas, anteriores y canceladas</span>
        </button>
      </div>
    </div>
  )
}
