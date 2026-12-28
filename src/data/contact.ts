import type { PendingValue } from '../types/content.ts'

interface ContactChannel {
  id: 'address' | 'phone' | 'email' | 'social'
  label: string
  value: PendingValue
  /** Enlace del canal: mapa, `tel:`, `mailto:` o perfil. */
  href?: string
}

export const contact: { title: string; intro: string; channels: ContactChannel[] } = {
  title: 'Ven a entrenar',
  intro: 'Escríbenos o visítanos y te contamos cómo empezar.',
  channels: [
    { id: 'address', label: 'Dirección', value: null },
    { id: 'phone', label: 'Teléfono y WhatsApp', value: null },
    { id: 'email', label: 'Correo', value: null },
    { id: 'social', label: 'Redes sociales', value: null },
  ],
}
