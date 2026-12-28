import { useReducedMotion } from 'motion/react'
import { Container } from '../../components/ui/Container.tsx'
import { about } from '../../data/about.ts'
import { PrinciplesScroll } from './PrinciplesScroll.tsx'

export function About() {
  const reducedMotion = useReducedMotion()

  const heading = (
    <h2 id="nosotros-title" className="text-heading xl:text-5xl">
      {about.title}
    </h2>
  )

  return (
    <section id="nosotros" aria-labelledby="nosotros-title">
      {reducedMotion ? (
        <div className="py-20 lg:py-28">
          <Container>
            {heading}
            <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
              {about.principles.map(({ title, description, photo }) => (
                <li key={title} className="flex flex-col gap-4">
                  <img {...photo} loading="lazy" className="aspect-4/5 w-full rounded-md object-cover object-[70%_50%]" />
                  <h3 className="text-heading">{title}</h3>
                  <p className="text-lg leading-relaxed">{description}</p>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      ) : (
        <PrinciplesScroll heading={heading} principles={about.principles} />
      )}
    </section>
  )
}
