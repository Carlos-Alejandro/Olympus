import movementPortrait from '../assets/images/about-movement-portrait.webp'
import scaledPortrait from '../assets/images/about-scaled-portrait.webp'
import variedPortrait from '../assets/images/about-varied-portrait.webp'
import type { Photo } from '../types/content.ts'
import { photos } from './photos.ts'

export interface Principle {
  title: string
  description: string
  photo: Photo
  /** Recorte 4:5 de la misma foto para pantallas verticales, sin los lados que no se ven. */
  portrait: string
}

export const about: { title: string; principles: Principle[] } = {
  title: 'Qué es el cross training',
  principles: [
    {
      title: 'Movimientos útiles',
      description: 'Levantar, empujar, tirar, correr y saltar: lo mismo que haces fuera del gimnasio, con mejor técnica.',
      photo: photos.aboutMovement,
      portrait: movementPortrait,
    },
    {
      title: 'Cero rutina',
      description: 'Lo que entrenas hoy no se parece a lo de mañana.',
      photo: photos.aboutVaried,
      portrait: variedPortrait,
    },
    {
      title: 'A tu medida',
      description: 'La clase es la misma para todos; el peso y las repeticiones se ajustan a tu nivel.',
      photo: photos.aboutScaled,
      portrait: scaledPortrait,
    },
  ],
}
