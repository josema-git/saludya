// Toast simple para feedback. La rubrica de UX pide retroalimentacion visible
// en cada accion del usuario.
export default function Toast({ mensaje, tipo = 'exito' }) {
  return (
    <div className={`toast ${tipo}`} role="status" aria-live="polite">
      {mensaje}
    </div>
  )
}
