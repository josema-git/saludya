import { useState } from 'react'
import { clasificarCitas, cancelarCita } from '../lib/appointments.js'
import { formatearFechaLarga } from '../lib/format.js'

export default function MisCitas({ usuario, notificar, irAgendar }) {
  const [tab, setTab] = useState('proximas')
  const [porCancelar, setPorCancelar] = useState(null)
  const [version, setVersion] = useState(0) // fuerza recalculo tras cancelar

  const grupos = clasificarCitas(usuario.id)
  const lista = grupos[tab]

  function confirmarCancelacion() {
    cancelarCita(porCancelar.id)
    setPorCancelar(null)
    setVersion((v) => v + 1)
    notificar('Cita cancelada. El horario quedó libre.')
  }

  const tabs = [
    { k: 'proximas', label: `Próximas (${grupos.proximas.length})` },
    { k: 'anteriores', label: `Anteriores (${grupos.anteriores.length})` },
    { k: 'canceladas', label: `Canceladas (${grupos.canceladas.length})` },
  ]

  return (
    <div key={version}>
      <div className="row-between">
        <h1>Mis citas</h1>
        <button className="btn btn-primary" onClick={irAgendar}>Agendar nueva</button>
      </div>

      <div className="tabs" role="tablist">
        {tabs.map((t) => (
          <button key={t.k} role="tab" aria-selected={tab === t.k} className={tab === t.k ? 'active' : ''} onClick={() => setTab(t.k)}>
            {t.label}
          </button>
        ))}
      </div>

      {lista.length === 0 ? (
        <p className="empty">No tienes citas en esta sección.</p>
      ) : (
        lista.map((c) => (
          <div className="cita-item" key={c.id}>
            <div className="top">
              <div>
                <strong>{c.medicoNombre}</strong>
                <div className="muted">{formatearFechaLarga(c.fecha)} · {c.hora}</div>
                <div className="caption">{c.sede}</div>
              </div>
              <span className={`pill pill-${tab === 'anteriores' ? 'pasada' : c.estado}`}>
                {tab === 'anteriores' ? 'Atendida' : c.estado === 'cancelada' ? 'Cancelada' : 'Confirmada'}
              </span>
            </div>
            {tab === 'proximas' && (
              <div className="mt-2">
                <button className="btn btn-secondary" onClick={() => setPorCancelar(c)}>Cancelar cita</button>
              </div>
            )}
          </div>
        ))
      )}

      {porCancelar && (
        <div className="backdrop" role="dialog" aria-modal="true" aria-label="Confirmar cancelación">
          <div className="modal">
            <h3 style={{ marginTop: 0 }}>¿Cancelar esta cita?</h3>
            <p className="muted">
              {porCancelar.medicoNombre} · {formatearFechaLarga(porCancelar.fecha)} · {porCancelar.hora}
            </p>
            <p>Esta acción liberará el horario para otros pacientes.</p>
            <div className="actions">
              <button className="btn btn-secondary" onClick={() => setPorCancelar(null)}>Volver</button>
              <button className="btn btn-danger" onClick={confirmarCancelacion}>Sí, cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
