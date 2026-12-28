/** Un valor `null` es un dato que el gimnasio aún no ha confirmado. */
export type PendingValue = string | null

export interface Photo {
  src: string
  alt: string
  width: number
  height: number
}
