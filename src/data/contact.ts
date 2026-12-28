import type { PendingValue, Photo } from '../types/content.ts'
import { photos } from './photos.ts'

interface ContactChannel {
  id: 'address' | 'email' | 'social'
  label: string
  value: PendingValue
  /** Enlace del canal: mapa, `mailto:` o perfil. */
  href?: string
}

export const contact: { title: string; intro: string; photo: Photo; channels: ContactChannel[] } = {
  title: 'Ven a entrenar',
  intro: 'Escríbenos por WhatsApp y te contamos cómo empezar.',
  photo: photos.contact,
  channels: [
    { id: 'address', label: 'Dirección', value: null },
    { id: 'email', label: 'Correo', value: null },
    { id: 'social', label: 'Redes sociales', value: null },
  ],
}
