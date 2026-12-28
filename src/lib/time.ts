const pad = (value: number) => String(value).padStart(2, '0')

/** Suma minutos a una hora en formato `HH:MM`. */
export function addMinutes(time: string, minutes: number) {
  const [hours, mins] = time.split(':').map(Number)
  const total = (hours * 60 + mins + minutes) % (24 * 60)
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`
}

/** Segundos en formato de cronómetro, `MM:SS`. */
export function formatTimer(seconds: number) {
  return `${pad(Math.floor(seconds / 60))}:${pad(Math.floor(seconds % 60))}`
}
