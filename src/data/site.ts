/** Mensaje con el que se abre el chat. */
const whatsappMessage = 'Hola, quiero información para entrenar en Olympus CrossFit.'
const whatsapp = {
  number: '998 221 0316',
  // 52 es el prefijo de México
  href: `https://wa.me/529982210316?text=${encodeURIComponent(whatsappMessage)}`,
}

export const site = {
  name: 'Olympus CrossFit',
  navigation: [
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Programas', href: '#programas' },
    { label: 'Instalaciones', href: '#instalaciones' },
    { label: 'Coaches', href: '#coaches' },
    { label: 'Horarios', href: '#horarios' },
    { label: 'Membresías', href: '#membresias' },
  ],
  whatsapp,
  primaryAction: { label: 'Quiero entrenar', href: whatsapp.href },
}
