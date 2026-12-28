import type { PendingValue, Photo } from '../types/content.ts'

interface Coach {
  id: string
  name: PendingValue
  specialty: PendingValue
  photo: Photo | null
}

export const coaches: { title: string; intro: string; items: Coach[] } = {
  title: 'Coaches',
  intro: 'Las personas que dirigen cada clase y corrigen tu técnica.',
  items: [
    { id: 'coach-1', name: null, specialty: null, photo: null },
    { id: 'coach-2', name: null, specialty: null, photo: null },
    { id: 'coach-3', name: null, specialty: null, photo: null },
  ],
}
