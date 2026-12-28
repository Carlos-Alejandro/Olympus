import type { PendingValue, Photo } from '../types/content.ts'
import { photos } from './photos.ts'

interface Coach {
  id: string
  name: PendingValue
  specialty: PendingValue
  photo: Photo | null
}

export const coaches: { title: string; intro: string; pending?: string; items: Coach[] } = {
  title: 'Coaches',
  intro: 'Las personas que dirigen cada clase y corrigen tu técnica.',
  pending: 'Fotos de referencia',
  items: [
    { id: 'coach-1', name: null, specialty: null, photo: photos.coach1 },
    { id: 'coach-2', name: null, specialty: null, photo: photos.coach2 },
    { id: 'coach-3', name: null, specialty: null, photo: photos.coach3 },
  ],
}
