# SaludYa — MVP funcional (Fase 3)

Sistema web para agendar citas médicas en consultorios pequeños de Medellín.
Tercera entrega del curso **Análisis y Diseño de Sistemas** (Corporación Universitaria
Iberoamericana). Construido con **React + Vite**, persistencia en `localStorage` y
pruebas con **Vitest** + **React Testing Library**.

## Funcionalidad operativa

Flujo completo de agendamiento del paciente:

- Login y registro (validación de formularios; autenticación simulada).
- Dashboard con la próxima cita destacada y accesos rápidos.
- Agendar: especialidad → médico → fecha → hora → confirmación → éxito.
- Mis citas: pestañas Próximas / Anteriores / Canceladas, con cancelación
  (libera el horario, evita doble reserva).

## Requisitos

- Node.js 18 o superior.

## Correr en local

```bash
npm install
npm run dev      # abre http://localhost:5173
```

## Pruebas

```bash
npm test         # ejecuta pruebas unitarias y de integración (Vitest)
```

- `src/test/validation.test.js` — unitarias de validación de formularios.
- `src/test/appointments.test.js` — unitarias de la lógica de citas (crear, cancelar,
  disponibilidad, no doble reserva, clasificación).
- `src/test/flujo.integration.test.jsx` — integración del flujo completo en la interfaz.

## Build de producción

```bash
npm run build    # genera /dist
npm run preview  # sirve el build localmente
```

## Desplegar en Vercel

1. Sube esta carpeta a un repositorio en GitHub.
2. En https://vercel.com → **Add New → Project** → importa el repo.
3. Vercel detecta Vite automáticamente (ver `vercel.json`). Deja:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. **Deploy**. Al terminar quedará una URL pública del tipo
   `https://saludya-mvp.vercel.app`.

Alternativa por terminal:

```bash
npm i -g vercel
vercel        # primer despliegue (preview)
vercel --prod # despliegue a producción
```

## Stack

- React 18 + Vite 5
- Vitest 2 + Testing Library
- CSS propio con los tokens del UI Kit (azul #2D6A9F, turquesa #4ECDC4, fuente Inter).
