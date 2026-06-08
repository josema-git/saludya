// Datos semilla del MVP. En una version con backend esto vendria de la base
// de datos (PostgreSQL), pero para el MVP los dejo aca y la disponibilidad se
// arma en tiempo de ejecucion a partir de los proximos dias habiles.

export const especialidades = [
  { id: 'medicina-general', nombre: 'Medicina general', icono: '🩺' },
  { id: 'pediatria', nombre: 'Pediatría', icono: '👶' },
  { id: 'odontologia', nombre: 'Odontología', icono: '🦷' },
  { id: 'dermatologia', nombre: 'Dermatología', icono: '🧴' },
]

export const medicos = [
  { id: 'd1', nombre: 'Dr. Andrés Restrepo', especialidad: 'medicina-general', sede: 'Sede Laureles · Cra 70 #45-12', duracion: 20 },
  { id: 'd2', nombre: 'Dra. Laura Gómez', especialidad: 'medicina-general', sede: 'Sede Belén · Cl 30A #76-20', duracion: 20 },
  { id: 'd3', nombre: 'Dra. Camila Ortiz', especialidad: 'pediatria', sede: 'Sede Laureles · Cra 70 #45-12', duracion: 30 },
  { id: 'd4', nombre: 'Dr. Julián Mesa', especialidad: 'odontologia', sede: 'Sede Envigado · Cl 38 Sur #43-15', duracion: 30 },
  { id: 'd5', nombre: 'Dra. Sara Velásquez', especialidad: 'dermatologia', sede: 'Sede Belén · Cl 30A #76-20', duracion: 20 },
]

// Franjas base que ofrece cada medico en un dia de atencion.
export const franjasBase = ['08:00', '08:40', '09:20', '10:00', '10:40', '11:20', '14:00', '14:40', '15:20', '16:00']
