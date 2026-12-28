import { useReducedMotion, useScroll, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import { useRef } from 'react'
import { Button } from '../../components/ui/Button.tsx'
import { Container } from '../../components/ui/Container.tsx'
import { Pending } from '../../components/ui/Pending.tsx'
import { WhatsAppIcon } from '../../components/ui/WhatsAppIcon.tsx'
import { coach } from '../../data/coaches.ts'
import { site } from '../../data/site.ts'

/** Presentación del coach: fotografía a sangre y titular que se ilumina palabra a palabra. */
export function Coaches() {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const photoY = useTransform(() => `${(scrollYProgress.get() - 0.5) * 14}%`)
  const words = coach.title.split(' ')

  return (
    <section
      ref={sectionRef}
      id="coach"
      aria-labelledby="coach-title"
      className="relative overflow-hidden bg-background lg:flex lg:min-h-[min(80svh,52rem)] lg:items-center"
    >
      <div className="relative h-[46svh] overflow-hidden mask-b-from-60% lg:absolute lg:inset-y-0 lg:left-0 lg:h-full lg:w-[58%] lg:mask-r-from-45% lg:mask-b-from-100%">
        <m.img
          {...coach.photo}
          loading="lazy"
          style={reducedMotion ? undefined : { y: photoY }}
          className="absolute inset-x-0 -top-[8%] h-[116%] w-full max-w-none object-cover"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_30%,var(--color-accent),transparent_65%)] opacity-90 mix-blend-color" />
      </div>
      <Container>
        <div className="relative -mt-20 flex flex-col items-start gap-5 pb-14 lg:mt-0 lg:ml-auto lg:w-1/2 lg:gap-6 lg:py-16">
          <h2 id="coach-title" className="text-[clamp(2.75rem,1.5rem+4vw,6.5rem)] leading-[0.95] tracking-tight">
            {words.map((word, index) => (
              <Word key={word} index={index} total={words.length} progress={scrollYProgress} isStatic={!!reducedMotion}>
                {word}
              </Word>
            ))}
          </h2>
          <p className="max-w-[40ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">{coach.intro}</p>
          <div className="flex flex-wrap items-center gap-3">
            {coach.name ? (
              <p className="text-heading font-black uppercase [font-stretch:62%]">{coach.name}</p>
            ) : (
              <Pending>Nombre por confirmar</Pending>
            )}
            {coach.specialty && <p className="text-lg text-muted">{coach.specialty}</p>}
            {coach.pending && <Pending>{coach.pending}</Pending>}
          </div>
          <Button href={site.primaryAction.href} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
            <WhatsAppIcon className="size-5" />
            {site.primaryAction.label}
          </Button>
        </div>
      </Container>
    </section>
  )
}

interface WordProps {
  children: string
  index: number
  total: number
  progress: ReturnType<typeof useScroll>['scrollYProgress']
  isStatic: boolean
}

function Word({ children, index, total, progress, isStatic }: WordProps) {
  const start = 0.22 + (index / total) * 0.2
  const opacity = useTransform(() => Math.min(1, Math.max(0.15, (progress.get() - start) / 0.06)))

  return (
    <>
      <m.span style={isStatic ? undefined : { opacity }}>{children}</m.span>{' '}
    </>
  )
}
