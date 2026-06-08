import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App.jsx'
import { _resetCitas } from '../lib/appointments.js'

// PRUEBA DE INTEGRACIÓN — recorre el flujo completo de SaludYa desde el login
// hasta agendar una cita y verla en "Mis citas". Valida que los componentes
// (App, Login, Dashboard, Agendar, MisCitas) y la capa de datos trabajen juntos.
describe('Flujo completo de agendamiento', () => {
  beforeEach(() => _resetCitas())

  it('permite iniciar sesión, agendar una cita y encontrarla en Mis citas', async () => {
    const user = userEvent.setup()
    render(<App />)

    // 1. Login simulado.
    await user.type(screen.getByLabelText(/correo/i), 'cata@mail.com')
    await user.type(screen.getByLabelText(/contraseña/i), 'clave123')
    await user.click(screen.getByRole('button', { name: /iniciar sesión/i }))

    // Llegamos al dashboard.
    expect(await screen.findByText(/hola, cata/i)).toBeInTheDocument()

    // 2. Entrar al flujo de agendar.
    await user.click(screen.getByRole('button', { name: /^agendar$/i }))

    // 3. Especialidad -> Médico -> Fecha -> Hora.
    await user.click(screen.getByRole('button', { name: /medicina general/i }))
    await user.click(await screen.findByRole('button', { name: /Andrés Restrepo/i }))

    // Elegir el primer día disponible (los días aparecen como opciones).
    const seccionFecha = await screen.findByRole('region', { name: /fecha y hora/i })
    const botonesDia = within(seccionFecha).getAllByRole('button')
    // El primer botón es "Cambiar médico"; el segundo en adelante son días.
    await user.click(botonesDia[1])

    // Elegir la primera franja horaria disponible.
    const franja = await screen.findByRole('button', { name: '08:00' })
    await user.click(franja)

    // 4. Confirmar.
    await user.click(await screen.findByRole('button', { name: /confirmar cita/i }))

    // Pantalla de éxito.
    expect(await screen.findByText(/cita agendada/i)).toBeInTheDocument()

    // 5. Ver mis citas: la cita aparece en Próximas.
    await user.click(screen.getByRole('button', { name: /ver mis citas/i }))
    expect(await screen.findByText(/Andrés Restrepo/i)).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: /próximas \(1\)/i })).toBeInTheDocument()
  })

  it('valida el formulario de login y no deja entrar con datos vacíos', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /iniciar sesión/i }))
    expect(await screen.findByText(/correo inválido/i)).toBeInTheDocument()
    // Seguimos en la pantalla de login.
    expect(screen.getByRole('heading', { name: /iniciar sesión/i })).toBeInTheDocument()
  })
})
