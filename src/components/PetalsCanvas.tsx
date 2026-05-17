import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/scroll'

type Petal = {
  x: number
  y: number
  size: number
  speedY: number
  driftX: number
  sway: number
  opacity: number
  rotation: number
  rotationSpeed: number
}

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min
}

export function PetalsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let petals: Petal[] = []

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const w = window.innerWidth
      const h = window.innerHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.max(18, Math.min(42, Math.floor(w / 40)))
      petals = new Array(count).fill(0).map(() => ({
        x: rand(0, w),
        y: rand(-h, h),
        size: rand(6, 18),
        speedY: rand(0.25, 1.05),
        driftX: rand(-0.35, 0.35),
        sway: rand(0.6, 1.8),
        opacity: rand(0.22, 0.7),
        rotation: rand(0, Math.PI * 2),
        rotationSpeed: rand(-0.012, 0.012),
      }))
    }

    const drawPetal = (p: Petal) => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rotation)

      const r = p.size
      ctx.beginPath()
      ctx.moveTo(0, -r)
      ctx.bezierCurveTo(r * 0.9, -r * 0.6, r * 1.05, r * 0.35, 0, r)
      ctx.bezierCurveTo(-r * 1.05, r * 0.35, -r * 0.9, -r * 0.6, 0, -r)
      ctx.closePath()

      const grad = ctx.createRadialGradient(0, -r * 0.6, 1, 0, 0, r * 1.4)
      grad.addColorStop(0, `rgba(255,255,255,${p.opacity * 0.65})`)
      grad.addColorStop(0.55, `rgba(204,136,153,${p.opacity * 0.55})`)
      grad.addColorStop(1, `rgba(204,136,153,${p.opacity * 0.18})`)

      ctx.fillStyle = grad
      ctx.fill()

      ctx.restore()
    }

    let t = 0
    const animate = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      t += 0.01

      ctx.clearRect(0, 0, w, h)

      for (const p of petals) {
        p.y += p.speedY
        p.x += p.driftX + Math.sin(t * p.sway + p.y * 0.01) * 0.25
        p.rotation += p.rotationSpeed

        if (p.y - p.size > h + 24) {
          p.y = -rand(20, 180)
          p.x = rand(0, w)
        }

        if (p.x < -40) p.x = w + 40
        if (p.x > w + 40) p.x = -40

        drawPetal(p)
      }

      raf = window.requestAnimationFrame(animate)
    }

    resize()
    window.addEventListener('resize', resize)
    raf = window.requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('resize', resize)
      window.cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-70"
    />
  )
}
