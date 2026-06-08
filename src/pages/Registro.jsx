import { useState } from 'react'
import { validarRegistro } from '../lib/validation.js'

export default function Registro({ onRegistrado, irLogin }) {
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '', password: '' })
  const [errores, setErrores] = useState({})

  function set(campo, valor) {
    setForm((f) => ({ ...f, [campo]: valor }))
  }

  function enviar(e) {
    e.preventDefault()
    const { valido, errores } = validarRegistro(form)
    setErrores(errores)
    if (!valido) return
    onRegistrado({ id: form.email.toLowerCase(), nombre: form.nombre, email: form.email })
  }

  const campos = [
    { k: 'nombre', label: 'Nombre completo', type: 'text', ph: 'Catalina Pérez' },
    { k: 'email', label: 'Correo electrónico', type: 'email', ph: 'catalina@ejemplo.com' },
    { k: 'telefono', label: 'Teléfono', type: 'tel', ph: '3001234567' },
    { k: 'password', label: 'Contraseña', type: 'password', ph: 'Mínimo 6 caracteres' },
  ]

  return (
    <div className="card">
      <h1>Crear cuenta</h1>
      <p className="muted">Regístrate para empezar a agendar.</p>
      <form onSubmit={enviar} noValidate>
        {campos.map((c) => (
          <div key={c.k} className={`field ${errores[c.k] ? 'has-error' : ''}`}>
            <label htmlFor={c.k}>{c.label}</label>
            <input
              id={c.k}
              type={c.type}
              value={form[c.k]}
              placeholder={c.ph}
              onChange={(e) => set(c.k, e.target.value)}
            />
            {errores[c.k] && <div className="err">{errores[c.k]}</div>}
          </div>
        ))}
        <button type="submit" className="btn btn-primary btn-block">Registrarme</button>
      </form>
      <p className="mt-2 muted">
        ¿Ya tienes cuenta?{' '}
        <button className="linklike" onClick={irLogin}>Inicia sesión</button>
      </p>
    </div>
  )
}
