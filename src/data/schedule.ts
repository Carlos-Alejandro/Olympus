interface OpeningHours {
  label: string
  /** Días de la semana que abarca, de 0 (domingo) a 6 (sábado). */
  weekdays: number[]
  hours: string
  note?: string
  /** Apertura y cierre en formato de 24 horas, para buscadores. Solo si abre todas las semanas. */
  regular?: { opens: string; closes: string }
}

export const schedule: { title: string; openingHours: OpeningHours[] } = {
  title: 'Horarios',
  openingHours: [
    {
      label: 'Lunes a viernes',
      weekdays: [1, 2, 3, 4, 5],
      hours: '7 a. m. a 9 p. m.',
      note: 'Clases cada hora, la última a las 8 p. m.',
      regular: { opens: '07:00', closes: '21:00' },
    },
    { label: 'Sábado', weekdays: [6], hours: '5 p. m.', note: 'Sabawod, solo algunas semanas.' },
    { label: 'Domingo', weekdays: [0], hours: 'Cerrado' },
  ],
}
