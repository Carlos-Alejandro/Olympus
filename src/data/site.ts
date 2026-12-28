const name = 'Olympus Cross Training'

/** Enlace al chat de WhatsApp con el mensaje ya escrito. 52 es el prefijo de México. */
export function whatsappLink(message: string) {
  return `https://wa.me/529983960953?text=${encodeURIComponent(message)}`
}

const whatsapp = {
  number: '998 396 0953',
  href: whatsappLink(`Hola, quiero información para entrenar en ${name}.`),
}

export const site = {
  name,
  city: 'Cancún',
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
