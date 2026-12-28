import type { PendingValue, Photo } from '../types/content.ts'
import { photos } from './photos.ts'

interface Coach {
  title: string
  intro: string
  name: PendingValue
  specialty: PendingValue
  photo: Photo
}

/** El gimnasio tiene un solo coach. */
export const coach: Coach = {
  title: 'Tu coach en cada clase',
  intro: 'Conoce tu nivel y corrige tu técnica.',
  name: null,
  specialty: null,
  photo: photos.coach,
}
