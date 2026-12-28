import * as m from 'motion/react-m'
import type { ReactNode, Ref } from 'react'
import { Container } from './Container.tsx'
import { Pending } from './Pending.tsx'

const tones = {
  background: 'bg-background',
  surface: 'bg-surface',
  /** Sin fondo propio: para colocar sobre una fotografía. */
  overlay: 'relative',
  /** Sin fondo propio, con texto oscuro: para colocar sobre un panel `accent`. */
  transparent: 'relative text-background',
}

interface SectionProps {
  id: string
  title: string
  intro?: string
  /** Aviso visible cuando el contenido de la sección es provisional. */
  pending?: string
  tone?: keyof typeof tones
  /** Fija el contenido en pantalla mientras se recorre la sección (variante `pin`). */
  pinned?: boolean
  ref?: Ref<HTMLElement>
  children: ReactNode
}

export function Section({ id, title, intro, pending, tone = 'background', pinned = false, ref, children }: SectionProps) {
  const titleId = `${id}-title`

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={titleId}
      className={`${tones[tone]} ${pinned ? 'pin:h-[300svh] pin:scroll-mt-0' : ''}`}
    >
      <div
        className={`py-14 lg:py-[clamp(3.5rem,8svh,6rem)] ${pinned ? 'pin:sticky pin:top-0 pin:flex pin:h-svh pin:flex-col pin:justify-center pin:overflow-hidden pin:pt-18 pin:pb-5' : ''}`}
      >
        <Container>
          <div className="flex flex-col items-start gap-3 lg:gap-4">
            {/* El contenedor detecta la entrada: un elemento recortado por completo no cuenta como visible */}
            <m.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
              <m.h2
                id={titleId}
                className="text-title"
                variants={{
                  hidden: { clipPath: 'inset(-10% 0% 110% 0%)', y: 48 },
                  visible: { clipPath: 'inset(-10% 0% -10% 0%)', y: 0 },
                }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                {title}
              </m.h2>
            </m.div>
            {intro && <p className="max-w-[60ch] text-lg leading-relaxed">{intro}</p>}
            {pending && <Pending>{pending}</Pending>}
          </div>
          <div className={`mt-8 lg:mt-10 ${pinned ? 'pin:max-lg:mt-5' : ''}`}>{children}</div>
        </Container>
      </div>
    </section>
  )
}
