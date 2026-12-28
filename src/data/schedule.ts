import type { Photo } from '../types/content.ts'
import { photos } from './photos.ts'
import { site } from './site.ts'

interface OpeningHours {
  day: string
  hours: string
  note?: string
}

interface Schedule {
  title: string
  description: string
  classMinutes: number
  whatsappMessage: string
  photo: Photo
  /** Horario de apertura, no de cada clase. */
  openingHours: OpeningHours[]
}

export const schedule: Schedule = {
  title: 'Tu clase dura 1 hora',
  description: 'Sesenta minutos por clase, de principio a fin.',
  classMinutes: 60,
  whatsappMessage: `Hola, quiero conocer los horarios de clase de ${site.name}.`,
  photo: photos.schedule,
  openingHours: [
    { day: 'Lunes a viernes', hours: '7 a. m. a 9 p. m.' },
    { day: 'SábadoWOD', hours: '5 p. m.', note: 'Solo algunos sábados. Pregunta si hay esta semana.' },
    { day: 'Domingo', hours: 'Cerrado' },
  ],
}
