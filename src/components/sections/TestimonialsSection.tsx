import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { testimonials } from '../../data/content'
import { Reveal } from '../Reveal'

export function TestimonialsSection() {
  const items = useMemo(() => testimonials, [])
  const [active, setActive] = useState(0)

  useEffect(() => {
    const t = window.setInterval(
      () => setActive((v) => (v + 1) % items.length),
      5500,
    )
    return () => window.clearInterval(t)
  }, [items.length])

  const current = items[active]

  return (
    <section id="testimonials" className="relative py-16 md:py-24">
      <div className="container-page">
        <Reveal>
          <div className="section-kicker">TESTIMONIALS</div>
          <h2 className="section-title mt-2">Love notes</h2>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-neutral-700 md:text-base">
            Words from customers who chose softness.
          </p>
        </Reveal>

        <div className="mt-10">
          <Reveal>
            <div className="glass relative overflow-hidden rounded-3xl p-8 shadow-soft md:p-10">
              <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-puce/12 blur-3xl" />
              <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-white/35 blur-3xl" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5, ease: [0.21, 0.8, 0.22, 1] }}
                  className="relative"
                >
                  <p className="font-serif text-2xl leading-snug text-neutral-900 md:text-3xl">
                    {current.note}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-medium text-neutral-900">
                        {current.name}
                      </div>
                      <div className="mt-0.5 text-xs text-neutral-700">
                        {current.tag}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {items.map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setActive(i)}
                          aria-label={`Show testimonial ${i + 1}`}
                          className={
                            'h-2.5 w-2.5 rounded-full transition ' +
                            (i === active
                              ? 'bg-puce/80'
                              : 'bg-puce/25 hover:bg-puce/45')
                          }
                          data-cursor="hover"
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
