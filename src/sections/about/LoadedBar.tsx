import { cubicBezier, useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'
import * as m from 'motion/react-m'
import bar from '../../assets/images/bar.webp'
import plateA from '../../assets/images/plate-a.webp'
import plateB from '../../assets/images/plate-b.webp'
import plateC from '../../assets/images/plate-c.webp'

/** Distancia al extremo de la barra, en alturas de disco. Sale de las medidas del render. */
const plates = [
  { src: plateA, right: 0.731 },
  { src: plateB, right: 0.565 },
  { src: plateC, right: 0.437 },
]

const settle = cubicBezier(0.16, 1, 0.3, 1)

interface PlateProps {
  src: string
  right: number
  progress: MotionValue<number>
  range: [number, number]
}

function Plate({ src, right, progress, range }: PlateProps) {
  const x = useTransform(progress, range, ['110vw', '0vw'], { ease: settle })

  return (
    <m.img
      src={src}
      alt=""
      decoding="async"
      width={240}
      height={1000}
      style={{ x, right: `calc(var(--plate) * ${right})` }}
      className="absolute top-0 h-full w-auto max-w-none"
    />
  )
}

interface LoadedBarProps {
  progress: MotionValue<number>
  /** Tramo del scroll en el que entra cada disco. */
  ranges: [number, number][]
}

/** Barra que se carga disco a disco según avanza el scroll. Decorativa. */
export function LoadedBar({ progress, ranges }: LoadedBarProps) {
  return (
    <div
      aria-hidden="true"
      className="relative h-(--plate) w-full shrink-0 [--plate:clamp(0rem,100svh-31rem,30rem)] md:[--plate:min(50svh,100svh-21rem)] lg:[--plate:min(50svh,100svh-26rem,36rem)]"
    >
      <div className="absolute inset-y-0 right-4 lg:right-[12%]">
        <img
          src={bar}
          alt=""
          decoding="async"
          width={3600}
          height={180}
          className="absolute top-1/2 right-0 h-[calc(var(--plate)*0.1915)] w-auto max-w-none -translate-y-1/2 mask-l-from-60%"
        />
        {plates.map((plate, index) => (
          <Plate key={plate.src} {...plate} progress={progress} range={ranges[index]} />
        ))}
      </div>
    </div>
  )
}
