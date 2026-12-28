/** Enlace al chat de WhatsApp con el mensaje ya escrito. 52 es el prefijo de México. */
export function whatsappLink(message: string) {
  return `https://wa.me/529982210316?text=${encodeURIComponent(message)}`
}

const whatsapp = {
  number: '998 221 0316',
  href: whatsappLink('Hola, quiero información para entrenar en Olympus CrossFit.'),
}

export const site = {
  name: 'Olympus CrossFit',
  slogan: 'Forjando gladiadores',
  navigation: [
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Programas', href: '#programas' },
    { label: 'Instalaciones', href: '#instalaciones' },
    { label: 'Coach', href: '#coach' },
    { label: 'Horarios', href: '#horarios' },
    { label: 'Membresías', href: '#membresias' },
  ],
  whatsapp,
  primaryAction: { label: 'Quiero entrenar', href: whatsapp.href },
}
