import type { PendingValue, Photo } from '../types/content.ts'
import { photos } from './photos.ts'

interface Coach {
  title: string
  intro: string
  name: PendingValue
  specialty: PendingValue
  photo: Photo
  pending?: string
}

/** El gimnasio tiene un solo coach. */
export const coach: Coach = {
  title: 'Un coach, toda tu atención',
  intro: 'La misma persona dirige cada clase, conoce tu nivel y corrige tu técnica.',
  name: null,
  specialty: null,
  photo: photos.coach,
  pending: 'Foto de referencia',
}
