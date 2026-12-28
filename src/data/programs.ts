import type { Photo } from '../types/content.ts'
import { photos } from './photos.ts'

export interface Program {
  name: string
  description: string
  photo: Photo | null
}

export const programs: { title: string; pending?: string; items: Program[] } = {
  title: 'Programas',
  pending: 'Programas provisionales y fotos de referencia',
  items: [
    {
      name: 'Fundamentos',
      description: 'La técnica de los movimientos básicos, paso a paso, para empezar con seguridad.',
      photo: photos.programFundamentals,
    },
    {
      name: 'Cross Training',
      description: 'La clase en grupo: calentamiento, trabajo de fuerza o técnica y el entrenamiento del día.',
      photo: photos.programCrossfit,
    },
    {
      name: 'Halterofilia',
      description: 'Arrancada y envión, los dos levantamientos olímpicos con barra.',
      photo: photos.programWeightlifting,
    },
    {
      name: 'Gimnásticos',
      description: 'Control del propio peso: dominadas, fondos, anillas y paradas de manos.',
      photo: photos.programGymnastics,
    },
  ],
}
