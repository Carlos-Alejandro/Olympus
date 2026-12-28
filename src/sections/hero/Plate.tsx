const LETTERING = 'Olympus CrossFit'

/** Disco de peso visto de frente. Decorativo: entra rodando al cargar la página. */
export function Plate() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 1000"
      className="relative size-full animate-roll-in overflow-visible"
    >
      <defs>
        <linearGradient id="plate-edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" className="[stop-color:var(--color-accent)]" />
          <stop offset="0.35" className="[stop-color:var(--color-muted)]" stopOpacity="0.35" />
          <stop offset="1" className="[stop-color:var(--color-muted)]" stopOpacity="0.1" />
        </linearGradient>
        <path id="plate-lettering" d="M 500 860 A 360 360 0 0 1 500 140 A 360 360 0 0 1 500 860" />
      </defs>
      <circle cx="500" cy="500" r="494" className="fill-surface" stroke="url(#plate-edge)" strokeWidth="8" />
      <circle cx="500" cy="500" r="462" className="fill-none stroke-background" strokeWidth="6" />
      <g className="fill-muted text-[8.125rem] font-black uppercase [font-stretch:62%]">
        <text textAnchor="middle" textLength="960">
          <textPath href="#plate-lettering" startOffset="50%">
            {LETTERING}
          </textPath>
        </text>
      </g>
      <circle cx="500" cy="500" r="290" className="fill-background" stroke="url(#plate-edge)" strokeWidth="10" />
      <circle cx="500" cy="500" r="150" className="fill-surface stroke-muted/40" strokeWidth="4" />
      <circle cx="500" cy="500" r="92" className="fill-muted" />
      <circle cx="500" cy="500" r="50" className="fill-background" />
    </svg>
  )
}
