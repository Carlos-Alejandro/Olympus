import { useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import { useRef } from 'react'
import type { PointerEvent } from 'react'
import heroDesktop from '../../assets/images/hero-desktop.webp'
import heroMobile from '../../assets/images/hero-mobile.webp'
import { Button } from '../../components/ui/Button.tsx'
import { Container } from '../../components/ui/Container.tsx'
import { WhatsAppIcon } from '../../components/ui/WhatsAppIcon.tsx'
import { hero } from '../../data/hero.ts'
import { site } from '../../data/site.ts'
import { Dust } from './Dust.tsx'

const lineStyles = ['', 'text-outline', 'text-accent']
const POINTER_TRAVEL_PX = 14
const spring = { stiffness: 60, damping: 20 }

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.2])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -120])
  const contentOpacity = useTransform(scrollYProgress, [0.3, 0.85], [1, 0])
  const pointerX = useSpring(0, spring)
  const pointerY = useSpring(0, spring)

  const followPointer = (event: PointerEvent) => {
    if (reducedMotion || event.pointerType !== 'mouse') return
    pointerX.set((0.5 - event.clientX / window.innerWidth) * POINTER_TRAVEL_PX * 2)
    pointerY.set((0.5 - event.clientY / window.innerHeight) * POINTER_TRAVEL_PX * 2)
  }

  return (
    <section
      ref={sectionRef}
      id="inicio"
      aria-labelledby="inicio-title"
      onPointerMove={followPointer}
      className="relative flex min-h-svh items-end overflow-hidden pt-24 pb-24 lg:items-center lg:pb-16"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-[65%] overflow-hidden mask-b-from-30% mask-b-to-95% lg:h-full lg:mask-b-from-70% lg:mask-b-to-100%">
          <m.div
            className="size-full lg:ml-auto lg:w-4/5"
            style={reducedMotion ? undefined : { scale: imageScale, x: pointerX, y: pointerY }}
          >
            <picture>
              <source media="(min-width: 1024px)" srcSet={heroDesktop} width={2400} height={1500} />
              <img
                src={heroMobile}
                alt=""
                width={1080}
                height={1350}
                fetchPriority="high"
                className="size-full animate-lights-on object-cover"
              />
            </picture>
            {/* Luz naranja lateral sobre la fotografía en blanco y negro */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_35%,var(--color-accent),transparent_65%)] opacity-80 mix-blend-color" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_30%,var(--color-accent),transparent_55%)] opacity-35 mix-blend-screen" />
            <div className="absolute inset-0 hidden bg-linear-to-r from-background to-transparent to-55% lg:block landscape:block" />
          </m.div>
        </div>
        <Dust />
      </div>
      <Container>
        <m.div
          className="relative flex flex-col gap-7"
          style={reducedMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        >
          <div className="flex flex-col gap-3 lg:gap-4">
            {/* En móvil cae sobre la zona clara de la foto: lleva fondo propio */}
            <p
              className="w-fit animate-fade-up rounded-sm bg-background/80 px-2.5 py-1 text-base font-semibold lg:bg-transparent lg:p-0 lg:text-xl"
              style={{ animationDelay: '250ms' }}
            >
              {site.name}, {site.city}
            </p>
            <h1 id="inicio-title" className="text-display">
              {hero.titleLines.map((line, index) => (
                <span key={line} className="block overflow-hidden">
                  <span
                    className={`block w-fit animate-line-up whitespace-nowrap ${lineStyles[index]}`}
                    style={{ animationDelay: `${350 + index * 110}ms` }}
                  >
                    {line}{' '}
                  </span>
                </span>
              ))}
            </h1>
          </div>
          <p
            className="max-w-[46ch] animate-fade-up text-lg leading-relaxed lg:text-xl lg:leading-relaxed"
            style={{ animationDelay: '900ms' }}
          >
            {hero.intro}
          </p>
          <div
            className="flex animate-fade-up flex-col gap-3 sm:flex-row sm:gap-4"
            style={{ animationDelay: '1050ms' }}
          >
            <Button href={site.primaryAction.href} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-5" />
              {site.primaryAction.label}
            </Button>
            <Button href={hero.secondaryAction.href} variant="secondary">
              {hero.secondaryAction.label}
            </Button>
          </div>
        </m.div>
      </Container>
    </section>
  )
}
