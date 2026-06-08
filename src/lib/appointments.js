// Logica de citas de SaludYa. Toda la persistencia pasa por localStorage,
// pero las funciones de negocio reciben/retornan datos planos para poder
// probarlas de forma aislada.

import { medicos, franjasBase } from '../data/seed.js'

const STORAGE_KEY = 'saludya.citas'

function leerStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function escribirStorage(citas) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(citas))
}

export function obtenerCitas() {
  return leerStorage()
}

// Genera id corto sin dependencias externas.
function nuevoId() {
  return 'c-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}

// Devuelve los proximos N dias habiles (lun-vie) en formato YYYY-MM-DD.
export function proximosDiasHabiles(cantidad = 5, desde = new Date()) {
  const dias = []
  const cursor = new Date(desde)
  cursor.setDate(cursor.getDate() + 1) // arranco desde manana
  while (dias.length < cantidad) {
    const dow = cursor.getDay()
    if (dow !== 0 && dow !== 6) {
      dias.push(cursor.toISOString().slice(0, 10))
    }
    cursor.setDate(cursor.getDate() + 1)
  }
  return dias
}

// Calcula las franjas libres de un medico en una fecha, descontando las citas
// activas (no canceladas) que ya existen.
export function franjasDisponibles(medicoId, fecha, citas = obtenerCitas()) {
  const ocupadas = citas
    .filter((c) => c.medicoId === medicoId && c.fecha === fecha && c.estado !== 'cancelada')
    .map((c) => c.hora)
  return franjasBase.filter((h) => !ocupadas.includes(h))
}

// Crea una cita validando que la franja siga libre (evita doble reserva, que
// era justo el dolor que detectamos en las entrevistas).
export function crearCita({ pacienteId, pacienteNombre, especialidadId, medicoId, fecha, hora }) {
  if (!medicoId || !fecha || !hora) {
    throw new Error('Faltan datos para agendar la cita.')
  }
  const medico = medicos.find((m) => m.id === medicoId)
  if (!medico) throw new Error('El médico seleccionado no existe.')

  const citas = obtenerCitas()
  const libres = franjasDisponibles(medicoId, fecha, citas)
  if (!libres.includes(hora)) {
    throw new Error('Ese horario ya fue reservado, elige otro.')
  }

  const cita = {
    id: nuevoId(),
    pacienteId,
    pacienteNombre,
    especialidadId,
    medicoId,
    medicoNombre: medico.nombre,
    sede: medico.sede,
    fecha,
    hora,
    estado: 'confirmada',
    creadaEn: new Date().toISOString(),
  }
  citas.push(cita)
  escribirStorage(citas)
  return cita
}

// Cancela una cita. Devuelve la cita actualizada o null si no existe.
export function cancelarCita(citaId) {
  const citas = obtenerCitas()
  const idx = citas.findIndex((c) => c.id === citaId)
  if (idx === -1) return null
  citas[idx] = { ...citas[idx], estado: 'cancelada' }
  escribirStorage(citas)
  return citas[idx]
}

// Clasifica las citas de un paciente en proximas, anteriores y canceladas para
// alimentar las pestanas de "Mis citas".
export function clasificarCitas(pacienteId, hoy = new Date(), citas = obtenerCitas()) {
  const refHoy = hoy.toISOString().slice(0, 10)
  const mias = citas.filter((c) => c.pacienteId === pacienteId)
  const proximas = []
  const anteriores = []
  const canceladas = []
  for (const c of mias) {
    if (c.estado === 'cancelada') canceladas.push(c)
    else if (c.fecha >= refHoy) proximas.push(c)
    else anteriores.push(c)
  }
  const porFecha = (a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora)
  return {
    proximas: proximas.sort(porFecha),
    anteriores: anteriores.sort(porFecha).reverse(),
    canceladas: canceladas.sort(porFecha).reverse(),
  }
}

// Proxima cita confirmada del paciente, para destacarla en el dashboard.
export function proximaCita(pacienteId, hoy = new Date(), citas = obtenerCitas()) {
  return clasificarCitas(pacienteId, hoy, citas).proximas[0] || null
}

// Solo para pruebas / reinicio del demo.
export function _resetCitas() {
  localStorage.removeItem(STORAGE_KEY)
}
