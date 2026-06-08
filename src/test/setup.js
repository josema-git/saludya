import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

// Limpia el DOM y el localStorage entre pruebas para que no haya estado
// compartido que ensucie los resultados.
afterEach(() => {
  cleanup()
  localStorage.clear()
})
