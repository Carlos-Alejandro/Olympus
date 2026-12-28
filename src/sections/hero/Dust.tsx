import { useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'

const COUNT = 45

function createSpeck() {
  return {
    x: Math.random(),
    y: Math.random(),
    size: 0.5 + Math.random() * 1.5,
    drift: (Math.random() - 0.5) * 0.012,
    rise: 0.006 + Math.random() * 0.016,
    phase: Math.random() * Math.PI * 2,
  }
}

/** Polvo de magnesio en suspensión. Se detiene fuera de pantalla y con movimiento reducido. */
export function Dust() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context || reducedMotion) return

    const specks = Array.from({ length: COUNT }, createSpeck)
    const color = getComputedStyle(canvas).color
    let frame = 0
    let previous = 0

    const draw = (now: number) => {
      const seconds = Math.min((now - previous) / 1000, 0.05)
      previous = now
      context.clearRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = color

      for (const speck of specks) {
        speck.x = (speck.x + speck.drift * seconds + 1) % 1
        speck.y = (speck.y - speck.rise * seconds + 1) % 1
        context.globalAlpha = 0.12 + 0.3 * (0.5 + 0.5 * Math.sin(now / 1400 + speck.phase))
        context.beginPath()
        context.arc(speck.x * canvas.width, speck.y * canvas.height, speck.size * devicePixelRatio, 0, Math.PI * 2)
        context.fill()
      }

      frame = requestAnimationFrame(draw)
    }

    const resize = new ResizeObserver(() => {
      canvas.width = canvas.clientWidth * devicePixelRatio
      canvas.height = canvas.clientHeight * devicePixelRatio
    })
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) frame = requestAnimationFrame(draw)
    })
    resize.observe(canvas)
    visibility.observe(canvas)

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      visibility.disconnect()
    }
  }, [reducedMotion])

  return <canvas ref={canvasRef} className="absolute inset-0 size-full text-foreground" />
}
