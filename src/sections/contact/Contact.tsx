import { AtSign, MapPin } from 'lucide-react'
import { useReducedMotion, useScroll, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import { useRef } from 'react'
import { Button } from '../../components/ui/Button.tsx'
import { Section } from '../../components/ui/Section.tsx'
import { WhatsAppIcon } from '../../components/ui/WhatsAppIcon.tsx'
import { contact } from '../../data/contact.ts'
import { site } from '../../data/site.ts'

const icons = { address: MapPin, social: AtSign }

export function Contact() {
  const panelRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: panelRef, offset: ['start end', 'end start'] })
  const photoScale = useTransform(() => 1.3 - scrollYProgress.get() * 0.3)

  return (
    <div ref={panelRef} className="relative overflow-hidden bg-accent">
      <div className="h-48 overflow-hidden mix-blend-multiply sm:h-72 lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-1/2 lg:mask-l-from-50% xl:w-3/5">
        <m.img
          {...contact.photo}
          loading="lazy"
          style={reducedMotion ? undefined : { scale: photoScale }}
          className="size-full object-cover"
        />
      </div>
      <Section id="contacto" title={contact.title} intro={contact.intro} tone="transparent">
        <div className="flex flex-col items-start gap-9 lg:w-1/2">
          <Button
            href={site.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            variant="inverse"
            className="w-full sm:w-auto lg:min-h-16 lg:px-8 lg:text-xl"
          >
            <WhatsAppIcon className="size-6" />
            {site.whatsapp.number}
          </Button>
          <dl className="grid w-full gap-6 sm:grid-cols-[1.7fr_1fr] sm:gap-8">
            {contact.channels.map(({ id, label, links }) => {
              const Icon = icons[id]

              return (
                <div key={id} className="flex flex-col items-start gap-1">
                  <dt className="flex items-center gap-2 text-lg font-bold">
                    <Icon aria-hidden="true" className="size-5 shrink-0" />
                    {label}
                  </dt>
                  {id === 'address' && <dd className="mt-1 text-lg font-bold">{site.name}</dd>}
                  <dd className="flex flex-wrap gap-x-6 text-lg">
                    {links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center underline underline-offset-4 hover:decoration-2 focus-visible:outline-background"
                      >
                        {link.label}
                      </a>
                    ))}
                  </dd>
                </div>
              )
            })}
          </dl>
        </div>
      </Section>
    </div>
  )
}
