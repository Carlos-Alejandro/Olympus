import * as m from 'motion/react-m'
import { useSyncExternalStore } from 'react'
import { Button } from '../../components/ui/Button.tsx'
import { Section } from '../../components/ui/Section.tsx'
import { WhatsAppIcon } from '../../components/ui/WhatsAppIcon.tsx'
import { schedule } from '../../data/schedule.ts'
import { whatsappLink } from '../../data/site.ts'

const ease = [0.16, 1, 0.3, 1] as const

/** Día de la semana en Cancún, de 0 (domingo) a 6 (sábado), sin importar desde dónde se visite. */
function todayInCancun() {
  return new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Cancun' })).getDay()
}

const subscribe = () => () => {}

/** Horario de apertura, con el día de hoy resaltado. */
export function Schedule() {
  const { title, intro, whatsappMessage, openingHours } = schedule
  // En el HTML del build no hay «hoy»: sería el día en que se compiló
  const today = useSyncExternalStore(subscribe, todayInCancun, () => null)

  return (
    <Section id="horarios" title={title} intro={intro} tone="surface">
      <dl>
        {openingHours.map(({ label, weekdays, hours, note }, index) => {
          const isToday = today !== null && weekdays.includes(today)
          const transition = { duration: 1, delay: index * 0.12, ease }

          return (
            <m.div
              key={label}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              className={`relative flex flex-col gap-x-8 gap-y-1 py-5 sm:flex-row sm:items-baseline sm:justify-between lg:py-[clamp(1rem,2.6svh,1.75rem)] ${isToday ? 'text-accent' : ''}`}
            >
              <m.div
                aria-hidden="true"
                variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
                transition={transition}
                className={`absolute inset-x-0 top-0 h-px origin-left ${isToday ? 'bg-accent' : 'bg-muted/40'}`}
              />
              <dt className="overflow-hidden text-[clamp(1.75rem,1rem+3vw,4rem)] leading-none font-black uppercase [font-stretch:62%]">
                <m.span
                  className="block pt-[0.12em]"
                  variants={{ hidden: { y: '110%' }, visible: { y: '0%' } }}
                  transition={transition}
                >
                  {label}
                  {isToday && <span className="ml-3 align-middle text-base font-bold normal-case [font-stretch:100%]">Hoy</span>}
                </m.span>
              </dt>
              <m.dd
                className="text-xl font-bold lg:text-3xl"
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                transition={{ ...transition, delay: index * 0.12 + 0.3 }}
              >
                {hours}
                {note && <span className="block text-base font-normal text-foreground sm:text-right">{note}</span>}
              </m.dd>
            </m.div>
          )
        })}
      </dl>
      <Button
        href={whatsappLink(whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 w-full sm:w-auto"
      >
        <WhatsAppIcon className="size-5" />
        Preguntar horas
      </Button>
    </Section>
  )
}
