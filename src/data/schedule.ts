interface ScheduleDay {
  day: string
  /** Horas de clase, por ejemplo `['07:00', '19:00']`. Vacío: por confirmar. */
  classes: string[]
}

export const schedule: { title: string; days: ScheduleDay[] } = {
  title: 'Horarios',
  days: [
    { day: 'Lunes', classes: [] },
    { day: 'Martes', classes: [] },
    { day: 'Miércoles', classes: [] },
    { day: 'Jueves', classes: [] },
    { day: 'Viernes', classes: [] },
    { day: 'Sábado', classes: [] },
    { day: 'Domingo', classes: [] },
  ],
}
