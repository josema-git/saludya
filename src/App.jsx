import { useState, useCallback } from 'react'
import Login from './pages/Login.jsx'
import Registro from './pages/Registro.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Agendar from './pages/Agendar.jsx'
import MisCitas from './pages/MisCitas.jsx'
import Toast from './components/Toast.jsx'

// Sesion muy simple en memoria. El MVP no tiene backend de autenticacion real;
// el login es simulado y lo que importa de verdad es el flujo de citas.
export default function App() {
  const [usuario, setUsuario] = useState(null) // { id, nombre, email }
  const [vista, setVista] = useState('login') // login | registro | dashboard | agendar | citas
  const [toast, setToast] = useState(null)

  const notificar = useCallback((mensaje, tipo = 'exito') => {
    setToast({ mensaje, tipo })
    setTimeout(() => setToast(null), 2600)
  }, [])

  function iniciarSesion(datos) {
    setUsuario(datos)
    setVista('dashboard')
  }

  function cerrarSesion() {
    setUsuario(null)
    setVista('login')
  }

  // Si no hay sesion, solo se ven login/registro.
  if (!usuario) {
    return (
      <div className="app-shell">
        <Topbar usuario={null} />
        <div className="container auth-wrap">
          {vista === 'registro' ? (
            <Registro
              onRegistrado={(u) => { iniciarSesion(u); notificar('Cuenta creada. ¡Bienvenido a SaludYa!') }}
              irLogin={() => setVista('login')}
            />
          ) : (
            <Login
              onLogin={iniciarSesion}
              irRegistro={() => setVista('registro')}
            />
          )}
        </div>
        {toast && <Toast {...toast} />}
        <Pie />
      </div>
    )
  }

  return (
    <div className="app-shell">
      <Topbar usuario={usuario} vista={vista} ir={setVista} cerrarSesion={cerrarSesion} />
      <div className="container">
        {vista === 'dashboard' && (
          <Dashboard usuario={usuario} ir={setVista} />
        )}
        {vista === 'agendar' && (
          <Agendar
            usuario={usuario}
            notificar={notificar}
            alTerminar={() => setVista('citas')}
            cancelar={() => setVista('dashboard')}
          />
        )}
        {vista === 'citas' && (
          <MisCitas usuario={usuario} notificar={notificar} irAgendar={() => setVista('agendar')} />
        )}
      </div>
      {toast && <Toast {...toast} />}
      <Pie />
    </div>
  )
}

function Topbar({ usuario, vista, ir, cerrarSesion }) {
  return (
    <header className="topbar">
      <div className="brand"><span className="dot" /> SaludYa</div>
      {usuario && (
        <nav>
          <button aria-current={vista === 'dashboard'} onClick={() => ir('dashboard')}>Inicio</button>
          <button aria-current={vista === 'agendar'} onClick={() => ir('agendar')}>Agendar</button>
          <button aria-current={vista === 'citas'} onClick={() => ir('citas')}>Mis citas</button>
          <button onClick={cerrarSesion}>Salir</button>
        </nav>
      )}
    </header>
  )
}

function Pie() {
  return (
    <footer className="pie">
      SaludYa · MVP académico — Análisis y Diseño de Sistemas · Medellín, 2026
    </footer>
  )
}
