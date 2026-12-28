import * as m from 'motion/react-m'
import { Button } from '../../components/ui/Button.tsx'
import { Section } from '../../components/ui/Section.tsx'
import { WhatsAppIcon } from '../../components/ui/WhatsAppIcon.tsx'
import { schedule } from '../../data/schedule.ts'
import { whatsappLink } from '../../data/site.ts'
import { ClassTimer } from './ClassTimer.tsx'

const ease = [0.16, 1, 0.3, 1] as const

export function Schedule() {
  const { title, description, classMinutes, whatsappMessage, photo, openingHours } = schedule

  return (
    <div className="relative overflow-hidden bg-surface">
      {/* `screen` funde el negro de la fotografía con el fondo de la sección */}
      <img
        {...photo}
        loading="lazy"
        className="absolute top-0 right-0 h-full w-full object-cover object-top opacity-30 mix-blend-screen mask-b-from-40% lg:w-3/5 lg:mask-l-from-40% lg:mask-b-from-70%"
      />
      <Section id="horarios" title={title} intro={description} tone="overlay">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
          <ClassTimer minutes={classMinutes} />
          <div className="flex flex-col items-start gap-8">
            <m.dl
              className="w-full"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ staggerChildren: 0.12 }}
            >
              {openingHours.map(({ day, hours, note }) => (
                <m.div
                  key={day}
                  variants={{ hidden: { opacity: 0, x: 40 }, visible: { opacity: 1, x: 0 } }}
                  transition={{ duration: 0.8, ease }}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-muted/40 py-4"
                >
                  <dt className="text-heading font-black uppercase [font-stretch:62%]">{day}</dt>
                  <dd className="text-xl font-bold">{hours}</dd>
                  {note && <dd className="w-full text-base">{note}</dd>}
                </m.div>
              ))}
            </m.dl>
            <Button
              href={whatsappLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <WhatsAppIcon className="size-5" />
              Preguntar horarios
            </Button>
          </div>
        </div>
      </Section>
    </div>
  )
}
