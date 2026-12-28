import type { Photo } from '../types/content.ts'
import { photos } from './photos.ts'

export interface Principle {
  title: string
  description: string
  photo: Photo
}

export const about: { title: string; intro: string; principles: Principle[] } = {
  title: 'Qué es entrenar CrossFit',
  intro:
    'Un método de entrenamiento que combina fuerza, gimnasia y resistencia. Se practica en grupo y con la guía de un coach.',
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
      description: 'El peso, las repeticiones y el movimiento se ajustan a cada persona. El entrenamiento es el mismo; la exigencia, la tuya.',
      photo: photos.aboutScaled,
    },
  ],
}
