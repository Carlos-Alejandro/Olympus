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
      title: 'Siempre distinto',
      description: 'Los ejercicios, las cargas y los tiempos cambian de un día a otro para que el cuerpo siga adaptándose.',
      photo: photos.aboutVaried,
    },
    {
      title: 'Movimientos útiles',
      description: 'Levantar, empujar, tirar, correr y saltar: lo mismo que haces fuera del gimnasio, con mejor técnica.',
      photo: photos.aboutMovement,
    },
    {
      title: 'A tu medida',
      description: 'La clase es la misma para todos; el peso y las repeticiones se ajustan a tu nivel.',
      photo: photos.aboutScaled,
    },
  ],
}
