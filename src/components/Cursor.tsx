import { useEffect, useRef, useState } from 'react'

export function Cursor() {
  const dotRef = useRef<HTMLDivElement | null>(null)
  const ringRef = useRef<HTMLDivElement | null>(null)
  const [enabled, setEnabled] = useState(true)

  useEffect(() => {
    const coarse = window.matchMedia?.('(pointer: coarse)')?.matches ?? false
    setEnabled(!coarse)
    if (coarse) return

    let raf = 0
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 2
    let ringX = targetX
    let ringY = targetY
    let hovering = false

    const update = () => {
      ringX += (targetX - ringX) * 0.18
      ringY += (targetY - ringY) * 0.18

      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${hovering ? 1.35 : 1})`

      raf = window.requestAnimationFrame(update)
    }

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX
      targetY = e.clientY
    }

    const onOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.(
        'a, button, input, textarea, select, [data-cursor="hover"]',
      )
      hovering = Boolean(el)
    }

    raf = window.requestAnimationFrame(update)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.cancelAnimationFrame(raf)
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[60] h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-puce/40 bg-antique/10 backdrop-blur-sm"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[61] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-puce/70"
      />
    </>
  )
}
