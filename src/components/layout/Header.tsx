import { Menu, X } from 'lucide-react'
import { useMotionValueEvent, useScroll } from 'motion/react'
import * as m from 'motion/react-m'
import { useEffect, useRef, useState } from 'react'
import { site } from '../../data/site.ts'
import { Button } from '../ui/Button.tsx'
import { Container } from '../ui/Container.tsx'
import { WhatsAppIcon } from '../ui/WhatsAppIcon.tsx'
import { Wordmark } from './Wordmark.tsx'

const MENU_ID = 'menu-principal'
const HEADER_HEIGHT_PX = 64

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isHidden, setIsHidden] = useState(false)
  const [isOverHero, setIsOverHero] = useState(true)
  const { scrollY, scrollYProgress } = useScroll()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const { navigation, primaryAction } = site

  // Se oculta al bajar y vuelve al subir
  useMotionValueEvent(scrollY, 'change', (current) => {
    const previous = scrollY.getPrevious() ?? 0
    setIsHidden(current > previous && current > HEADER_HEIGHT_PX * 2)
    setIsOverHero(current < HEADER_HEIGHT_PX)
  })

  useEffect(() => {
    if (!isOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsOpen(false)
      toggleRef.current?.focus()
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  const close = () => setIsOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-10 transition-[translate,background-color] duration-500 ease-out-expo focus-within:translate-y-0 ${isHidden && !isOpen ? '-translate-y-full' : ''} ${isOverHero && !isOpen ? '' : 'bg-background'}`}
    >
      <m.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent"
      />
      <Container>
        <div className="flex h-16 items-center justify-between gap-6">
          <Wordmark />
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={isOpen}
            aria-controls={MENU_ID}
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setIsOpen(!isOpen)}
            className="-mr-2.5 flex size-11 cursor-pointer items-center justify-center xl:hidden"
          >
            {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <nav
            id={MENU_ID}
            aria-label="Principal"
            className={`${isOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] flex-col gap-6 overflow-y-auto border-b border-muted/20 bg-surface px-[clamp(1rem,5vw,8rem)] py-6 xl:static xl:flex xl:flex-row xl:items-center xl:gap-6 xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0`}
          >
            <ul className="flex flex-col xl:flex-row xl:gap-4 min-[1360px]:gap-7">
              {navigation.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={close}
                    className="flex min-h-12 items-center text-lg font-semibold tracking-wide uppercase transition-colors hover:text-accent xl:min-h-11 xl:text-sm"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <Button
              href={primaryAction.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="whitespace-nowrap xl:min-h-11 xl:px-5 xl:text-sm"
            >
              <WhatsAppIcon className="size-5" />
              {primaryAction.label}
            </Button>
          </nav>
        </div>
      </Container>
    </header>
  )
}
