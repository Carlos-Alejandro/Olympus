import type { Photo } from '../types/content.ts'
import { photos } from './photos.ts'

export interface Principle {
  title: string
  description: string
  photo: Photo
}

export const about: { title: string; principles: Principle[] } = {
  title: 'Qué es el cross training',
  principles: [
    {
      title: 'Movimientos útiles',
      description: 'Levantar, empujar, tirar, correr y saltar: lo mismo que haces fuera del gimnasio, con mejor técnica.',
      photo: photos.aboutMovement,
    },
    {
      title: 'Cero rutina',
      description: 'Lo que entrenas hoy no se parece a lo de mañana.',
      photo: photos.aboutVaried,
    },
    {
      title: 'A tu medida',
      description: 'La clase es la misma para todos; el peso y las repeticiones se ajustan a tu nivel.',
      photo: photos.aboutScaled,
    },
  ],
}
