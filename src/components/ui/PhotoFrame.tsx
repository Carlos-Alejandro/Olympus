import { Image } from 'lucide-react'
import * as m from 'motion/react-m'
import type { Photo } from '../../types/content.ts'

interface PhotoFrameProps {
  photo: Photo | null
  /** Posición en la lista: escalona la entrada. */
  order?: number
  className?: string
}

/** Fotografía que se descubre al entrar en pantalla. Sin foto, reserva el espacio y lo indica. */
export function PhotoFrame({ photo, order = 0, className = '' }: PhotoFrameProps) {
  const transition = { duration: 1.1, delay: order * 0.12, ease: [0.16, 1, 0.3, 1] as const }

  return (
    <m.div
      className={`w-full overflow-hidden rounded-md ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <m.div
        className="size-full"
        variants={{
          hidden: { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.25 },
          visible: { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 },
        }}
        transition={transition}
      >
        {photo ? (
          <img {...photo} loading="lazy" className="size-full object-cover" />
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-2 bg-linear-to-t from-accent/15 to-muted/10 text-sm text-foreground">
            <Image aria-hidden="true" className="size-6" />
            Foto pendiente
          </div>
        )}
      </m.div>
    </m.div>
  )
}
