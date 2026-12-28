import { useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { useState } from 'react'
import type { RefObject } from 'react'

/**
 * Divide el recorrido de una sección fija en pasos iguales.
 * `step` es el paso actual, para lanzar transiciones completas; `progress` va de 0 a `total`,
 * suavizado para que la rueda del ratón no avance a saltos.
 * Con movimiento reducido la sección no se fija: el recorrido es su paso por el centro de la pantalla.
 */
export function useScrollStep(target: RefObject<HTMLElement | null>, total: number) {
  const [step, setStep] = useState(0)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target,
    offset: reduceMotion ? ['start center', 'end center'] : ['start start', 'end end'],
  })
  const progress = useSpring(0, { stiffness: 90, damping: 24, restDelta: 0.001 })

  useMotionValueEvent(scrollYProgress, 'change', (current) => {
    setStep(Math.min(total - 1, Math.floor(current * total)))
    progress.set(current * total)
  })

  return { step, progress }
}
