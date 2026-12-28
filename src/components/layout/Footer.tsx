import { site } from '../../data/site.ts'
import { Container } from '../ui/Container.tsx'
import { Wordmark } from './Wordmark.tsx'

export function Footer() {
  return (
    <footer className="bg-surface pt-12 pb-24">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <Wordmark />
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
      </Container>
    </footer>
  )
}
