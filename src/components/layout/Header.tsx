import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { site } from '../../data/site.ts'
import { Button } from '../ui/Button.tsx'
import { Container } from '../ui/Container.tsx'
import { Wordmark } from './Wordmark.tsx'

const MENU_ID = 'menu-principal'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const { navigation, primaryAction } = site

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
    <header className="sticky top-0 z-10 border-b border-muted/20 bg-background">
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
            className={`${isOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] flex-col gap-6 overflow-y-auto border-b border-muted/20 bg-surface px-4 py-6 sm:px-6 lg:px-8 xl:static xl:flex xl:flex-row xl:items-center xl:gap-8 xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0`}
          >
            <ul className="flex flex-col xl:flex-row xl:gap-7">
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
            <Button href={primaryAction.href} onClick={close} className="xl:min-h-11 xl:px-5 xl:text-sm">
              {primaryAction.label}
            </Button>
          </nav>
        </div>
      </Container>
    </header>
  )
}
