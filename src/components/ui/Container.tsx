import type { ReactNode } from 'react'

interface ContainerProps {
  children: ReactNode
}

/** Limita el ancho del contenido y aplica el margen lateral común. */
export function Container({ children }: ContainerProps) {
  return <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
}
