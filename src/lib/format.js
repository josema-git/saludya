// Utilidades de formato de fechas en espanol, sin librerias externas.
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']

// Recibe 'YYYY-MM-DD' y devuelve algo como "martes, 9 de junio".
export function formatearFechaLarga(iso) {
  if (!iso) return ''
  const [a, m, d] = iso.split('-').map(Number)
  const fecha = new Date(a, m - 1, d)
  return `${DIAS[fecha.getDay()]}, ${d} de ${MESES[m - 1]}`
}

// Version corta "09 jun" para chips de seleccion de dia.
export function formatearFechaCorta(iso) {
  if (!iso) return ''
  const [, m, d] = iso.split('-').map(Number)
  return `${String(d).padStart(2, '0')} ${MESES[m - 1].slice(0, 3)}`
}
