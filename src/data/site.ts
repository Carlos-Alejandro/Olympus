import type { PendingValue } from '../types/content.ts'

const name = 'Olympus Cross Training'
const city = 'Cancún'
/** Dominio con `https://` y sin barra final. Sin él, el enlace compartido no muestra imagen. */
const url: PendingValue = null as PendingValue

/** 52 es el prefijo de México. */
const WHATSAPP_ID = '529983960953'

/** Enlace al chat de WhatsApp con el mensaje ya escrito. */
export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_ID}?text=${encodeURIComponent(message)}`
}

const whatsapp = {
  number: '998 396 0953',
  international: `+${WHATSAPP_ID}`,
  href: whatsappLink(`Hola, quiero información para entrenar en ${name}.`),
}

export const site = {
  name,
  city,
  url,
  address: { street: 'Av. Puerto Juárez 812', postalCode: '77528', city, region: 'Quintana Roo' },
  slogan: 'Forjando gladiadores',
  navigation: [
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Entrenamiento', href: '#entrenamiento' },
    { label: 'Instalaciones', href: '#instalaciones' },
    { label: 'Coach', href: '#coach' },
    { label: 'Horarios', href: '#horarios' },
    { label: 'Membresías', href: '#membresias' },
  ],
  whatsapp,
  primaryAction: { label: 'Quiero entrenar', href: whatsapp.href },
}
