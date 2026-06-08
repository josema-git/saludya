import { describe, it, expect, beforeEach } from 'vitest'
import {
  crearCita,
  cancelarCita,
  franjasDisponibles,
  clasificarCitas,
  proximaCita,
  proximosDiasHabiles,
  obtenerCitas,
  _resetCitas,
} from '../lib/appointments.js'

const base = {
  pacienteId: 'cata@mail.com',
  pacienteNombre: 'Catalina',
  especialidadId: 'medicina-general',
  medicoId: 'd1',
}

// PRUEBAS UNITARIAS — lógica de citas.
describe('proximosDiasHabiles', () => {
  it('devuelve la cantidad pedida y nunca cae en sábado ni domingo', () => {
    const dias = proximosDiasHabiles(5, new Date('2026-06-08')) // lunes
    expect(dias).toHaveLength(5)
    for (const d of dias) {
      const dow = new Date(d + 'T00:00:00').getDay()
      expect(dow).not.toBe(0)
      expect(dow).not.toBe(6)
    }
  })
})

describe('crearCita', () => {
  beforeEach(() => _resetCitas())

  it('crea una cita confirmada y la guarda', () => {
    const cita = crearCita({ ...base, fecha: '2026-06-09', hora: '08:00' })
    expect(cita.estado).toBe('confirmada')
    expect(cita.medicoNombre).toMatch(/Andrés/)
    expect(obtenerCitas()).toHaveLength(1)
  })

  it('impide reservar dos veces el mismo médico, fecha y hora (no doble reserva)', () => {
    crearCita({ ...base, fecha: '2026-06-09', hora: '08:00' })
    expect(() => crearCita({ ...base, fecha: '2026-06-09', hora: '08:00' }))
      .toThrowError(/ya fue reservado/)
    expect(obtenerCitas()).toHaveLength(1)
  })

  it('lanza error si faltan datos obligatorios', () => {
    expect(() => crearCita({ ...base, fecha: '2026-06-09' })).toThrow()
  })
})

describe('franjasDisponibles', () => {
  beforeEach(() => _resetCitas())

  it('descuenta de la lista la franja ya ocupada', () => {
    crearCita({ ...base, fecha: '2026-06-09', hora: '08:00' })
    const libres = franjasDisponibles('d1', '2026-06-09')
    expect(libres).not.toContain('08:00')
    expect(libres).toContain('08:40')
  })

  it('vuelve a ofrecer la franja cuando la cita se cancela', () => {
    const cita = crearCita({ ...base, fecha: '2026-06-09', hora: '08:00' })
    cancelarCita(cita.id)
    expect(franjasDisponibles('d1', '2026-06-09')).toContain('08:00')
  })
})

describe('cancelarCita', () => {
  beforeEach(() => _resetCitas())

  it('cambia el estado a cancelada', () => {
    const cita = crearCita({ ...base, fecha: '2026-06-09', hora: '09:20' })
    const out = cancelarCita(cita.id)
    expect(out.estado).toBe('cancelada')
  })

  it('devuelve null si la cita no existe', () => {
    expect(cancelarCita('no-existe')).toBeNull()
  })
})

describe('clasificarCitas y proximaCita', () => {
  beforeEach(() => _resetCitas())

  it('separa próximas, anteriores y canceladas y ordena la próxima primero', () => {
    const hoy = new Date('2026-06-08')
    crearCita({ ...base, fecha: '2026-06-12', hora: '10:00' })
    crearCita({ ...base, fecha: '2026-06-10', hora: '08:00' })
    const cancelable = crearCita({ ...base, fecha: '2026-06-11', hora: '14:00' })
    cancelarCita(cancelable.id)

    const grupos = clasificarCitas(base.pacienteId, hoy)
    expect(grupos.proximas).toHaveLength(2)
    expect(grupos.canceladas).toHaveLength(1)
    expect(grupos.proximas[0].fecha).toBe('2026-06-10') // la más cercana primero

    expect(proximaCita(base.pacienteId, hoy).fecha).toBe('2026-06-10')
  })
})
