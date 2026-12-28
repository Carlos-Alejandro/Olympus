import type { Photo } from '../types/content.ts'
import { photos } from './photos.ts'

interface ContactChannel {
  id: 'address' | 'social'
  label: string
  links: { label: string; href: string }[]
}

export const contact: { title: string; intro: string; photo: Photo; channels: ContactChannel[] } = {
  title: 'Ven a entrenar',
  intro: 'Escríbenos por WhatsApp: te decimos precios y cómo empezar.',
  photo: photos.contact,
  channels: [
    {
      id: 'address',
      label: 'Dirección',
      links: [
        {
          label: 'Av. Puerto Juárez 812, 77528 Cancún, Q.R.',
          href: 'https://www.google.com/maps/search/?api=1&query=Olympus+cross+Cancun%2C+Av.+Puerto+Ju%C3%A1rez+812%2C+77528+Canc%C3%BAn',
        },
      ],
    },
    {
      id: 'social',
      label: 'Redes sociales',
      links: [
        { label: 'Instagram', href: 'https://www.instagram.com/olympuscrosstraining/' },
        { label: 'Facebook', href: 'https://www.facebook.com/OLYMPUSCANCUN' },
      ],
    },
  ],
}
