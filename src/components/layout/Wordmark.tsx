import { site } from '../../data/site.ts'
import { Logo } from '../ui/Logo.tsx'

/** Logotipo en horizontal, con enlace al inicio. */
export function Wordmark() {
  return (
    <a href="#inicio" aria-label={site.name} className="group flex min-h-11 w-fit items-center gap-3">
      <Logo part="emblem" className="h-10 transition-colors duration-500 group-hover:text-accent lg:h-12" />
      <Logo part="wordmark" className="h-4 lg:h-5" />
    </a>
  )
}
