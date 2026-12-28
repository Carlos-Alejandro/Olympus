const pad = (value: number) => String(value).padStart(2, '0')

/** Segundos en formato de cronómetro, `MM:SS`. */
export function formatTimer(seconds: number) {
  return `${pad(Math.floor(seconds / 60))}:${pad(Math.floor(seconds % 60))}`
}
