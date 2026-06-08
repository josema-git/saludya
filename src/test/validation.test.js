import { describe, it, expect } from 'vitest'
import { validarEmail, validarRegistro, validarLogin } from '../lib/validation.js'

// PRUEBAS UNITARIAS — validaciones de formularios.
describe('validarEmail', () => {
  it('acepta correos con formato válido', () => {
    expect(validarEmail('jose@ejemplo.com')).toBe(true)
  })
  it('rechaza correos sin arroba o sin dominio', () => {
    expect(validarEmail('joseejemplo.com')).toBe(false)
    expect(validarEmail('jose@')).toBe(false)
    expect(validarEmail('')).toBe(false)
  })
})

describe('validarRegistro', () => {
  it('marca como válido un formulario completo y correcto', () => {
    const r = validarRegistro({ nombre: 'Catalina Pérez', email: 'cata@mail.com', telefono: '3001234567', password: 'clave123' })
    expect(r.valido).toBe(true)
    expect(r.errores).toEqual({})
  })

  it('reporta error en cada campo inválido', () => {
    const r = validarRegistro({ nombre: 'Jo', email: 'malcorreo', telefono: '12', password: '123' })
    expect(r.valido).toBe(false)
    expect(r.errores).toHaveProperty('nombre')
    expect(r.errores).toHaveProperty('email')
    expect(r.errores).toHaveProperty('telefono')
    expect(r.errores).toHaveProperty('password')
  })

  it('rechaza contraseñas de menos de 6 caracteres', () => {
    const r = validarRegistro({ nombre: 'Catalina Pérez', email: 'cata@mail.com', telefono: '3001234567', password: '123' })
    expect(r.valido).toBe(false)
    expect(r.errores.password).toBeDefined()
  })
})

describe('validarLogin', () => {
  it('exige correo válido y contraseña no vacía', () => {
    expect(validarLogin({ email: 'a@b.com', password: 'x' }).valido).toBe(true)
    expect(validarLogin({ email: 'mal', password: 'x' }).valido).toBe(false)
    expect(validarLogin({ email: 'a@b.com', password: '' }).valido).toBe(false)
  })
})
