import type { Photo } from '../types/content.ts'

interface Facility {
  name: string
  photo: Photo | null
}

export const facilities: { title: string; pending?: string; items: Facility[] } = {
  title: 'Instalaciones',
  pending: 'Zonas y fotografías por confirmar',
  items: [
    { name: 'Zona de entrenamiento', photo: null },
    { name: 'Barras y discos', photo: null },
    { name: 'Estructura y anillas', photo: null },
  ],
}
