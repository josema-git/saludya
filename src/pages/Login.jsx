import { useState } from 'react'
import { validarLogin } from '../lib/validation.js'

// Login simulado: cualquier credencial valida entra. El objetivo del MVP es el
// flujo de citas, no la autenticacion real (eso seria backend, fuera de alcance).
export default function Login({ onLogin, irRegistro }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errores, setErrores] = useState({})

  function enviar(e) {
    e.preventDefault()
    const { valido, errores } = validarLogin({ email, password })
    setErrores(errores)
    if (!valido) return
    const nombre = email.split('@')[0]
    onLogin({ id: email.toLowerCase(), nombre, email })
  }

  return (
    <div className="card">
      <h1>Iniciar sesión</h1>
      <p className="muted">Entra para agendar y ver tus citas.</p>
      <form onSubmit={enviar} noValidate>
        <div className={`field ${errores.email ? 'has-error' : ''}`}>
          <label htmlFor="email">Correo electrónico</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tucorreo@ejemplo.com" />
          {errores.email && <div className="err">{errores.email}</div>}
        </div>
        <div className={`field ${errores.password ? 'has-error' : ''}`}>
          <label htmlFor="password">Contraseña</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••" />
          {errores.password && <div className="err">{errores.password}</div>}
        </div>
        <button type="submit" className="btn btn-primary btn-block">Iniciar sesión</button>
      </form>
      <p className="mt-2 muted">
        ¿No tienes cuenta?{' '}
        <button className="linklike" onClick={irRegistro}>Regístrate</button>
      </p>
    </div>
  )
}
