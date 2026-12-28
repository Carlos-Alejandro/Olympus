import { site } from './site.ts'

interface OpeningHours {
  label: string
  /** Días de la semana que abarca, de 0 (domingo) a 6 (sábado). */
  weekdays: number[]
  hours: string
  note?: string
}

/** Horario de apertura, no de cada clase. */
export const schedule: { title: string; intro: string; whatsappMessage: string; openingHours: OpeningHours[] } = {
  title: 'Horarios',
  intro: 'Cada clase dura 1 hora.',
  whatsappMessage: `Hola, ¿a qué horas hay clase en ${site.name}?`,
  openingHours: [
    { label: 'Lunes a viernes', weekdays: [1, 2, 3, 4, 5], hours: '7 a. m. a 9 p. m.' },
    { label: 'Sábado', weekdays: [6], hours: '5 p. m.', note: 'Sabawod, solo algunas semanas.' },
    { label: 'Domingo', weekdays: [0], hours: 'Cerrado' },
  ],
}
