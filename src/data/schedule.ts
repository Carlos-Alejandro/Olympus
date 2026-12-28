import type { Photo } from '../types/content.ts'
import { photos } from './photos.ts'

interface ScheduleDay {
  day: string
  /** Horas de clase, por ejemplo `['07:00', '19:00']`. Vacío: por confirmar. */
  classes: string[]
}

export const schedule: { title: string; pending?: string; photo: Photo; days: ScheduleDay[] } = {
  title: 'Horarios',
  pending: 'Foto de referencia',
  photo: photos.schedule,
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
