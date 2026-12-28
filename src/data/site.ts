const name = 'Olympus Cross Training'

/** Enlace al chat de WhatsApp con el mensaje ya escrito. 52 es el prefijo de México. */
export function whatsappLink(message: string) {
  return `https://wa.me/529982210316?text=${encodeURIComponent(message)}`
}

const whatsapp = {
  number: '998 221 0316',
  href: whatsappLink(`Hola, quiero información para entrenar en ${name}.`),
}

export const site = {
  name,
  city: 'Cancún',
  slogan: 'Forjando gladiadores',
  navigation: [
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Entrenamiento', href: '#entrenamiento' },
    { label: 'Comunidad', href: '#comunidad' },
    { label: 'Coach', href: '#coach' },
    { label: 'Horarios', href: '#horarios' },
    { label: 'Contacto', href: '#contacto' },
  ],
  whatsapp,
  primaryAction: { label: 'Quiero entrenar', href: whatsapp.href },
}
