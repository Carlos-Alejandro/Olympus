import type { Photo } from '../types/content.ts'
import { photos } from './photos.ts'

interface Facility {
  name: string
  photo: Photo | null
}

export const facilities: { title: string; pending?: string; items: Facility[] } = {
  title: 'Instalaciones',
  pending: 'Zonas por confirmar y fotos de referencia',
  items: [
    { name: 'Zona de entrenamiento', photo: photos.facilityFloor },
    { name: 'Barras y discos', photo: photos.facilityBarbell },
    { name: 'Estructura y anillas', photo: photos.facilityRings },
  ],
}
