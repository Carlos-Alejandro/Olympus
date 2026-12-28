import { Button } from '../../components/ui/Button.tsx'
import { Container } from '../../components/ui/Container.tsx'
import { hero } from '../../data/hero.ts'
import { site } from '../../data/site.ts'
import { Plate } from './Plate.tsx'

export function Hero() {
  const [solidLine, outlineLine, accentLine] = hero.titleLines

  return (
    <section
      id="inicio"
      aria-labelledby="inicio-title"
      className="relative flex min-h-[calc(100svh-4rem)] items-end overflow-hidden py-10 lg:items-center"
    >
      <div className="absolute top-6 -right-28 size-[min(38svh,20rem)] sm:-right-24 sm:size-[30rem] lg:top-1/2 lg:-right-52 lg:size-[min(92svh,56vw)] lg:-translate-y-1/2">
        <div
          aria-hidden="true"
          className="absolute -inset-1/4 bg-radial from-accent/30 to-transparent to-65%"
        />
        <Plate />
      </div>
      <Container>
        <div className="relative flex flex-col gap-7">
          <h1 id="inicio-title" className="text-display">
            <span className="block">{solidLine} </span>
            <span className="block text-outline">{outlineLine} </span>
            <span className="block text-accent">{accentLine}</span>
          </h1>
          <p className="max-w-[46ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">{hero.intro}</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button href={site.primaryAction.href}>{site.primaryAction.label}</Button>
            <Button href={hero.secondaryAction.href} variant="secondary">
              {hero.secondaryAction.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
