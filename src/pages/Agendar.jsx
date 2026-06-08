import { useMemo, useState } from 'react'
import { especialidades, medicos } from '../data/seed.js'
import { proximosDiasHabiles, franjasDisponibles, crearCita } from '../lib/appointments.js'
import { formatearFechaLarga, formatearFechaCorta } from '../lib/format.js'

// Flujo de agendamiento en 4 pasos + pantalla de exito. Es el caso de uso
// central de SaludYa (US-03) y el que mayor satisfaccion mostraba en el
// Customer Journey Map.
const PASOS = ['Especialidad', 'Médico', 'Fecha y hora', 'Confirmar']

export default function Agendar({ usuario, notificar, alTerminar, cancelar }) {
  const [paso, setPaso] = useState(0)
  const [especialidadId, setEspecialidadId] = useState(null)
  const [medicoId, setMedicoId] = useState(null)
  const [fecha, setFecha] = useState(null)
  const [hora, setHora] = useState(null)
  const [exito, setExito] = useState(null)
  const [error, setError] = useState(null)

  const dias = useMemo(() => proximosDiasHabiles(5), [])
  const medicosFiltrados = useMemo(
    () => medicos.filter((m) => m.especialidad === especialidadId),
    [especialidadId]
  )
  const medico = medicos.find((m) => m.id === medicoId)
  const especialidad = especialidades.find((e) => e.id === especialidadId)
  const horasLibres = useMemo(
    () => (medicoId && fecha ? franjasDisponibles(medicoId, fecha) : []),
    [medicoId, fecha]
  )

  function elegirEspecialidad(id) {
    setEspecialidadId(id); setMedicoId(null); setFecha(null); setHora(null)
    setPaso(1)
  }
  function elegirMedico(id) {
    setMedicoId(id); setFecha(null); setHora(null)
    setPaso(2)
  }
  function elegirHora(h) {
    setHora(h); setPaso(3)
  }

  function confirmar() {
    setError(null)
    try {
      const cita = crearCita({
        pacienteId: usuario.id,
        pacienteNombre: usuario.nombre,
        especialidadId,
        medicoId,
        fecha,
        hora,
      })
      setExito(cita)
    } catch (e) {
      // Por ejemplo, si alguien reservo esa franja mientras tanto.
      setError(e.message)
      notificar(e.message, 'error')
    }
  }

  if (exito) {
    return (
      <div className="card" role="status">
        <div style={{ fontSize: 48 }}>✅</div>
        <h1>¡Cita agendada!</h1>
        <p className="muted">Te enviaremos un recordatorio 24 horas antes.</p>
        <dl className="summary mt-2">
          <dt>Médico</dt><dd>{exito.medicoNombre}</dd>
          <dt>Fecha y hora</dt><dd>{formatearFechaLarga(exito.fecha)} · {exito.hora}</dd>
          <dt>Sede</dt><dd>{exito.sede}</dd>
        </dl>
        <button className="btn btn-primary" onClick={alTerminar}>Ver mis citas</button>
      </div>
    )
  }

  return (
    <div>
      <div className="row-between">
        <h1>Agendar cita</h1>
        <button className="linklike" onClick={cancelar}>Cancelar</button>
      </div>

      <div className="steps">
        {PASOS.map((p, i) => (
          <div key={p} className={`step ${i === paso ? 'active' : ''} ${i < paso ? 'done' : ''}`}>
            <span className="num">{i < paso ? '✓' : i + 1}</span> {p}
          </div>
        ))}
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {paso === 0 && (
        <section aria-label="Selecciona especialidad">
          <h3>¿Qué necesitas?</h3>
          <div className="option-grid">
            {especialidades.map((e) => (
              <button key={e.id} className={`option ${especialidadId === e.id ? 'selected' : ''}`} onClick={() => elegirEspecialidad(e.id)}>
                <span className="ico">{e.icono}</span>
                <div className="ttl">{e.nombre}</div>
              </button>
            ))}
          </div>
        </section>
      )}

      {paso === 1 && (
        <section aria-label="Selecciona médico">
          <button className="linklike" onClick={() => setPaso(0)}>← Cambiar especialidad</button>
          <h3>Médicos de {especialidad?.nombre}</h3>
          <div className="option-grid">
            {medicosFiltrados.map((m) => (
              <button key={m.id} className={`option ${medicoId === m.id ? 'selected' : ''}`} onClick={() => elegirMedico(m.id)}>
                <div className="ttl">{m.nombre}</div>
                <div className="sub">{m.sede}</div>
                <div className="sub">Consulta de {m.duracion} min</div>
              </button>
            ))}
          </div>
        </section>
      )}

      {paso === 2 && (
        <section aria-label="Selecciona fecha y hora">
          <button className="linklike" onClick={() => setPaso(1)}>← Cambiar médico</button>
          <h3>Elige el día</h3>
          <div className="option-grid">
            {dias.map((d) => (
              <button key={d} className={`option ${fecha === d ? 'selected' : ''}`} onClick={() => { setFecha(d); setHora(null) }}>
                <div className="ttl">{formatearFechaCorta(d)}</div>
                <div className="sub">{formatearFechaLarga(d).split(',')[0]}</div>
              </button>
            ))}
          </div>

          {fecha && (
            <div className="mt-3">
              <h3>Horarios disponibles</h3>
              {horasLibres.length === 0 ? (
                <p className="empty">No hay horarios libres ese día. Prueba con otra fecha.</p>
              ) : (
                <div className="slot-grid">
                  {horasLibres.map((h) => (
                    <button key={h} className={`slot ${hora === h ? 'selected' : ''}`} onClick={() => elegirHora(h)}>
                      {h}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {paso === 3 && medico && (
        <section aria-label="Confirmar cita">
          <button className="linklike" onClick={() => setPaso(2)}>← Cambiar horario</button>
          <div className="card mt-2">
            <h3 style={{ marginTop: 0 }}>Revisa los datos</h3>
            <dl className="summary">
              <dt>Especialidad</dt><dd>{especialidad?.nombre}</dd>
              <dt>Médico</dt><dd>{medico.nombre}</dd>
              <dt>Fecha y hora</dt><dd>{formatearFechaLarga(fecha)} · {hora}</dd>
              <dt>Sede</dt><dd>{medico.sede}</dd>
            </dl>
            <button className="btn btn-primary btn-block" onClick={confirmar}>Confirmar cita</button>
          </div>
        </section>
      )}
    </div>
  )
}
