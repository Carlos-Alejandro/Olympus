import type { Photo } from '../types/content.ts'
import { photos } from './photos.ts'

export interface Program {
  name: string
  description: string
  photo: Photo
}

/** Lo que se trabaja dentro de la clase. No son clases ni planes aparte. */
export const programs: { title: string; pending?: string; items: Program[] } = {
  title: 'Qué entrenamos',
  pending: 'Fotos de referencia',
  items: [
    { name: 'Fuerza', description: 'Levantar y cargar peso con barra y pesas rusas.', photo: photos.programStrength },
    {
      name: 'Halterofilia',
      description: 'Arrancada y envión, los dos levantamientos olímpicos.',
      photo: photos.programWeightlifting,
    },
    {
      name: 'Gimnásticos',
      description: 'Control de tu propio peso: dominadas, fondos y anillas.',
      photo: photos.programGymnastics,
    },
    { name: 'Resistencia', description: 'Series cortas contra el reloj.', photo: photos.programConditioning },
  ],
}
