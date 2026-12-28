import { useReducedMotion, useScroll, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import { useRef } from 'react'
import { Container } from '../../components/ui/Container.tsx'
import { Logo } from '../../components/ui/Logo.tsx'
import { PhotoFrame } from '../../components/ui/PhotoFrame.tsx'
import { community } from '../../data/community.ts'

const ease = [0.16, 1, 0.3, 1] as const
const emblemSize = 'h-24 lg:h-[clamp(6rem,18svh,12rem)]'
/** Franja que cruza el emblema de izquierda a derecha. */
const glint = ['inset(0% 100% 0% 0%)', 'inset(0% 35% 0% 35%)', 'inset(0% 0% 0% 100%)']

/** El mural del gimnasio se desliza de fondo; encima, el lema y las fotos del grupo. */
export function Community() {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const muralX = useTransform(() => `${scrollYProgress.get() * -18}%`)

  return (
    <section
      ref={sectionRef}
      id="comunidad"
      aria-labelledby="comunidad-title"
      className="relative overflow-hidden bg-background pb-14 lg:pb-[clamp(3rem,7svh,5rem)]"
    >
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-80 overflow-hidden mask-b-from-35% lg:h-[52svh]">
        <m.img
          {...community.mural}
          alt=""
          loading="lazy"
          style={reducedMotion ? undefined : { x: muralX }}
          className="h-full w-auto max-w-none min-w-[122%] object-cover"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,var(--color-accent),transparent_70%)] mix-blend-color" />
        <div className="absolute inset-0 bg-background/45 lg:bg-transparent lg:bg-linear-to-r lg:from-background/85 lg:to-background/10" />
      </div>
      <Container>
        <m.div
          className="relative flex flex-col items-start gap-4 pt-14 lg:pt-[clamp(3rem,8svh,6rem)]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          {/* El emblema se forja de abajo arriba y lo recorre un destello */}
          <m.div
            className="relative"
            variants={{ hidden: { clipPath: 'inset(100% 0% 0% 0%)' }, visible: { clipPath: 'inset(0% 0% 0% 0%)' } }}
            transition={{ duration: 1.4, ease }}
          >
            <Logo part="emblem" className={`${emblemSize} text-accent`} />
            <m.div
              className="absolute inset-0"
              variants={{ hidden: { clipPath: glint[0] }, visible: { clipPath: glint } }}
              transition={{ duration: 1.1, delay: 1, ease: 'easeInOut' }}
            >
              <Logo part="emblem" className={emblemSize} />
            </m.div>
          </m.div>
          <h2 id="comunidad-title" className="text-title">
            {community.title.split(' ').map((word, index) => (
              <span key={word} className="inline-block overflow-hidden pt-[0.06em] align-bottom">
                <m.span
                  className="inline-block"
                  variants={{ hidden: { y: '110%' }, visible: { y: '0%' } }}
                  transition={{ duration: 0.9, delay: 0.25 + index * 0.12, ease }}
                >
                  {word}
                </m.span>
                {'\u00a0'}
              </span>
            ))}
          </h2>
          <p className="max-w-[46ch] text-lg leading-relaxed">{community.intro}</p>
        </m.div>
      </Container>
      {/* En móvil, las fotos se deslizan con el dedo; en escritorio se ven las tres a la vez */}
      <ul
        tabIndex={0}
        aria-label="Fotos de la comunidad"
        className="relative mx-auto mt-8 flex w-full max-w-[160rem] snap-x snap-mandatory scroll-px-[clamp(1rem,5vw,8rem)] gap-3 overflow-x-auto px-[clamp(1rem,5vw,8rem)] [scrollbar-width:none] lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible"
      >
        {community.items.map((photo, index) => (
          <li key={photo.src} className="group w-[84%] shrink-0 snap-start sm:w-[60%] lg:w-auto">
            <PhotoFrame photo={photo} order={index} amount={0.05} className="aspect-[8/5]" />
          </li>
        ))}
      </ul>
    </section>
  )
}
