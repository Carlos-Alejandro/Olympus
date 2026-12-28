import type { ReactNode } from 'react'

interface ContainerProps {
  children: ReactNode
}

/** Aplica el margen lateral común, proporcional a la pantalla, y limita el ancho en monitores muy grandes. */
export function Container({ children }: ContainerProps) {
  return <div className="mx-auto w-full max-w-[160rem] px-[clamp(1rem,5vw,8rem)]">{children}</div>
}
