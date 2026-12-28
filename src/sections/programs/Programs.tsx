import { useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'
import * as m from 'motion/react-m'
import { useRef, useState } from 'react'
import { Section } from '../../components/ui/Section.tsx'
import { programs } from '../../data/programs.ts'
import type { Program } from '../../data/programs.ts'
import { useScrollStep } from '../../hooks/useScrollStep.ts'

/**
 * La sección se queda fija mientras el scroll recorre los programas; el cursor también los activa.
 * Si la pantalla es muy baja o hay movimiento reducido, es una lista normal.
 */
export function Programs() {
  const sectionRef = useRef<HTMLElement>(null)
  const { step, progress } = useScrollStep(sectionRef, programs.items.length)
  // El programa señalado manda hasta que el scroll cambia de paso
  const [hovered, setHovered] = useState<{ index: number; step: number } | null>(null)
  const active = hovered?.step === step ? hovered.index : step

  return (
    <Section ref={sectionRef} id="programas" title={programs.title} pending={programs.pending} pinned>
      <div className="grid gap-10 pin:max-lg:gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12">
        <ul
          onPointerLeave={() => setHovered(null)}
          className="relative border-b border-muted/30 pin:max-xl:border-b-0 pin:max-xl:pb-27"
        >
          {programs.items.map((program, index) => (
            <Row
              key={program.name}
              program={program}
              index={index}
              isActive={index === active}
              progress={progress}
              onActivate={() => setHovered({ index, step })}
            />
          ))}
        </ul>
        <div
          aria-hidden="true"
          className="relative overflow-hidden rounded-md max-lg:hidden pin:max-lg:order-first pin:max-lg:block pin:max-lg:h-[clamp(4rem,calc(100svh-34rem),22rem)]"
        >
          {programs.items.map(
            ({ name, photo }, index) =>
              photo && (
                <img
                  key={name}
                  {...photo}
                  alt=""
                  loading="lazy"
                  className={`absolute inset-0 size-full object-cover transition-[clip-path,scale] duration-900 ease-out-expo ${index <= active ? 'scale-100 [clip-path:inset(0)]' : 'scale-115 [clip-path:inset(100%_0_0_0)]'}`}
                />
              ),
          )}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_15%,var(--color-accent),transparent_70%)] opacity-90 mix-blend-color" />
        </div>
      </div>
    </Section>
  )
}

interface RowProps {
  program: Program
  index: number
  isActive: boolean
  progress: MotionValue<number>
  onActivate: () => void
}

function Row({ program: { name, description, photo }, index, isActive, progress, onActivate }: RowProps) {
  // Parte del recorrido que corresponde a este programa
  const scaleX = useTransform(() => Math.min(1, Math.max(0, progress.get() - index)))

  return (
    <li
      onPointerEnter={onActivate}
      className="grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-x-4 gap-y-1.5 border-t border-muted/30 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-x-6 lg:grid-cols-1 lg:py-[clamp(0.5rem,1.6svh,1.5rem)] xl:grid-cols-[minmax(0,1fr)_minmax(0,26ch)] 2xl:grid-cols-[minmax(0,1fr)_minmax(0,32ch)] xl:gap-x-8 pin:max-lg:grid-cols-1 pin:max-lg:py-[1.1svh]"
    >
      <m.div
        aria-hidden="true"
        style={{ scaleX }}
        className="col-span-full -mt-[calc(1.1svh+2px)] mb-[calc(1.1svh-0.375rem)] hidden h-0.5 origin-left bg-accent pin:block lg:-mt-[calc(clamp(0.5rem,1.6svh,1.5rem)+2px)] lg:mb-[calc(clamp(0.5rem,1.6svh,1.5rem)-0.375rem)]"
      />
      {photo && (
        <img
          {...photo}
          loading="lazy"
          className="row-span-2 aspect-square w-full rounded-md object-cover sm:aspect-4/3 lg:hidden pin:hidden"
        />
      )}
      <m.div
        initial={{ opacity: 0, x: -48 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      >
        <h3
          className={`relative w-fit whitespace-nowrap text-[clamp(1.75rem,0.75rem+5vw,3.5rem)] leading-none transition-[translate,opacity] duration-700 ease-out-expo lg:text-[clamp(3rem,min(4.4vw,7.5svh),6rem)] pin:max-lg:text-[clamp(1.75rem,min(10vw,5.4svh),4rem)] ${isActive ? 'pin:translate-x-3 lg:translate-x-4' : 'pin:max-lg:opacity-40'}`}
        >
          <span
            className={`text-outline transition-opacity duration-500 max-lg:hidden ${isActive ? 'opacity-0' : ''}`}
          >
            {name}
          </span>
          <span
            aria-hidden="true"
            className={`absolute inset-0 transition-[clip-path] duration-700 ease-out-expo max-lg:hidden ${isActive ? '[clip-path:inset(-10%_-2%_-10%_0)]' : '[clip-path:inset(-10%_100%_-10%_0)]'}`}
          >
            {name}
          </span>
          <span className="lg:hidden">{name}</span>
        </h3>
      </m.div>
      {/* Con la escena fija y sin sitio al lado, las descripciones comparten el hueco bajo la lista */}
      <p
        className={`max-w-[46ch] text-base leading-normal text-muted transition-opacity duration-500 pin:max-xl:absolute pin:max-xl:bottom-0 pin:max-xl:left-0 pin:max-xl:h-24 pin:max-xl:pr-16 pin:max-xl:leading-snug pin:max-xl:text-foreground ${isActive ? '' : 'pin:max-xl:opacity-0'}`}
      >
        {description}
      </p>
    </li>
  )
}
