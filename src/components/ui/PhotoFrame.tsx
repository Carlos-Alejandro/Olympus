import { useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Image } from 'lucide-react'
import * as m from 'motion/react-m'
import { useRef } from 'react'
import type { Photo } from '../../types/content.ts'

interface PhotoFrameProps {
  photo: Photo | null
  /** Posición en la lista: escalona la entrada. */
  order?: number
  /** Parte del marco que debe verse para descubrir la foto. */
  amount?: number
  className?: string
}

/**
 * Fotografía que se descubre al entrar en pantalla y se desplaza dentro del marco con el scroll.
 * Dentro de un `group`, la luz naranja aparece al pasar el cursor; en pantallas táctiles queda fija.
 * Sin foto, reserva el espacio y lo indica.
 */
export function PhotoFrame({ photo, order = 0, amount = 0.25, className = '' }: PhotoFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] })
  const y = useTransform(() => `${(scrollYProgress.get() - 0.5) * 12}%`)
  const transition = { duration: 1.1, delay: order * 0.12, ease: [0.16, 1, 0.3, 1] as const }

  return (
    <m.div
      ref={frameRef}
      className={`relative w-full overflow-hidden rounded-md ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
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
          <>
            {/* La imagen sobresale del marco lo que recorre con el scroll */}
            <m.div style={reducedMotion ? undefined : { y }} className="absolute inset-x-0 -inset-y-[8%]">
              <img
                {...photo}
                loading="lazy"
                className="size-full object-cover transition-[scale] duration-1000 ease-out-expo group-hover:scale-105"
              />
            </m.div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,var(--color-accent),transparent_75%)] opacity-0 mix-blend-color transition-opacity duration-700 group-hover:opacity-90 pointer-coarse:opacity-70" />
          </>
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
