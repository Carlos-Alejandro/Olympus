import type { Photo } from '../types/content.ts'
import { photos } from './photos.ts'

interface ScheduleDay {
  day: string
  /** Hora de inicio de cada clase, por ejemplo `['07:00', '19:00']`. La de fin se calcula. */
  classes: string[]
}

interface Schedule {
  title: string
  description: string
  classMinutes: number
  whatsappMessage: string
  photo: Photo
  pending?: string
  /** Vacío hasta confirmar las horas: la tabla solo aparece cuando hay datos. */
  days: ScheduleDay[]
}

export const schedule: Schedule = {
  title: 'Tu clase dura 1 hora',
  description: 'Sesenta minutos por clase, de principio a fin.',
  classMinutes: 60,
  whatsappMessage: 'Hola, quiero conocer los horarios de clase de Olympus CrossFit.',
  photo: photos.schedule,
  pending: 'Horas de clase por confirmar',
  days: [],
}
