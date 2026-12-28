import { Pending } from '../../components/ui/Pending.tsx'
import { Section } from '../../components/ui/Section.tsx'
import { schedule } from '../../data/schedule.ts'

export function Schedule() {
  return (
    <Section id="horarios" title={schedule.title} tone="surface">
      <dl className="grid gap-x-12 lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-4">
        {schedule.days.map(({ day, classes }) => (
          <div
            key={day}
            className="flex min-h-18 flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-muted/30 py-4"
          >
            <dt className="text-heading font-black uppercase [font-stretch:62%]">{day}</dt>
            <dd className="flex flex-wrap gap-x-4 gap-y-1 text-lg font-bold tabular-nums">
              {classes.length > 0 ? (
                classes.map((time) => <time key={time}>{time}</time>)
              ) : (
                <span className="text-muted">
                  <Pending />
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
