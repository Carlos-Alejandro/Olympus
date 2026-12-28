/** Un valor `null` es un dato que el gimnasio aún no ha confirmado. */
export type PendingValue = string | null

export interface Photo {
  src: string
  alt: string
  width: number
  height: number
  /** Versiones por ancho; el navegador elige según `sizes` y la densidad de la pantalla. */
  srcSet?: string
  sizes?: string
}
