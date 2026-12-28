import * as m from 'motion/react-m'
import { site } from '../../data/site.ts'
import { Container } from '../ui/Container.tsx'
import { Logo } from '../ui/Logo.tsx'

export function Footer() {
  return (
    <footer className="overflow-hidden bg-surface pt-10">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="flex items-center gap-4 text-lg font-semibold">
            <Logo part="emblem" className="h-12" />
            <span>
              {site.name}
              <span className="block text-base font-normal text-muted">{site.slogan}</span>
            </span>
          </p>
          <nav aria-label="Pie de página">
            <ul className="flex flex-wrap gap-x-6">
              {site.navigation.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="flex min-h-11 items-center text-muted transition-colors hover:text-foreground"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <m.div className="mt-10 overflow-hidden pb-24" initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <m.div
            variants={{ hidden: { y: '100%', opacity: 0 }, visible: { y: '0%', opacity: 1 } }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <Logo part="wordmark" className="w-full text-foreground/10" />
          </m.div>
        </m.div>
      </Container>
    </footer>
  )
}
