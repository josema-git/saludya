// Validaciones de formularios. Las dejo como funciones puras para poder
// probarlas sin montar la interfaz.

export function validarEmail(email) {
  if (!email) return false
  // No busco una regex perfecta, solo algo razonable para el MVP.
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

export function validarRegistro({ nombre, email, telefono, password }) {
  const errores = {}
  if (!nombre || nombre.trim().length < 3) {
    errores.nombre = 'Escribe tu nombre completo.'
  }
  if (!validarEmail(email)) {
    errores.email = 'El correo no tiene un formato válido.'
  }
  if (!telefono || !/^\d{7,10}$/.test(telefono.trim())) {
    errores.telefono = 'El teléfono debe tener entre 7 y 10 dígitos.'
  }
  if (!password || password.length < 6) {
    errores.password = 'La contraseña debe tener al menos 6 caracteres.'
  }
  return { valido: Object.keys(errores).length === 0, errores }
}

export function validarLogin({ email, password }) {
  const errores = {}
  if (!validarEmail(email)) errores.email = 'Correo inválido.'
  if (!password) errores.password = 'Ingresa tu contraseña.'
  return { valido: Object.keys(errores).length === 0, errores }
}
