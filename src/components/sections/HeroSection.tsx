import { motion, useScroll, useTransform } from 'framer-motion'
import { FloralArtwork } from '../FloralArtwork'
import { scrollToId } from '../../lib/scroll'

export function HeroSection() {
  const { scrollY } = useScroll()
  const artY = useTransform(scrollY, [0, 600], [0, 80])
  const glowY = useTransform(scrollY, [0, 600], [0, -40])

  return (
    <section id="home" className="relative overflow-hidden pt-28 md:pt-32">
      <div className="absolute inset-0">
        <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-puce/15 blur-3xl" />
        <motion.div
          style={{ y: glowY }}
          className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-puce/12 blur-3xl"
        />
        <div className="absolute bottom-[-140px] left-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-white/35 blur-3xl" />
      </div>

      <div className="container-page relative z-10">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.21, 0.8, 0.22, 1] }}
              className="glass rounded-3xl p-7 shadow-soft md:p-10"
            >
              <div className="section-kicker">K O P I</div>
              <h1 className="mt-3 font-display text-5xl tracking-tight md:text-6xl">
                kopi
              </h1>
              <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-neutral-700 md:text-base">
                Flowers crafted with warmth and meaning.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => scrollToId('featured')}
                  data-cursor="hover"
                >
                  Shop Collection
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => scrollToId('about')}
                  data-cursor="hover"
                >
                  Our Story
                </button>
              </div>

              <div className="mt-6 flex items-center gap-3 text-xs text-neutral-600">
                <span className="inline-flex h-2 w-2 rounded-full bg-puce/60" />
                <span>Hand-tied • Soft palettes • Minimal wrap</span>
              </div>
            </motion.div>
          </div>

          <div className="md:col-span-6">
            <motion.div
              style={{ y: artY }}
              className="relative mx-auto w-full max-w-xl"
            >
              <div className="absolute -inset-4 rounded-[2.5rem] bg-white/25 blur-2xl" />
              <div className="relative">
                <FloralArtwork
                  variant="peony"
                  className="h-[320px] md:h-[420px]"
                />

                <motion.div
                  className="absolute -left-6 top-8 hidden h-24 w-24 rounded-full border border-white/40 bg-antique/50 backdrop-blur md:block"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  className="absolute -right-4 bottom-10 hidden h-16 w-16 rounded-full border border-white/40 bg-puce/15 backdrop-blur md:block"
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
            </motion.div>
          </div>
        </div>

        <div className="mt-14 pb-12 md:mt-20 md:pb-16">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: 'Seasonal simplicity',
                body: 'Curated stems in airy palettes — never loud, always intentional.',
              },
              {
                title: 'Premium wrap',
                body: 'Soft paper + ribbon details with a calm boutique finish.',
              },
              {
                title: 'Warm gifting',
                body: 'Notes, care tips, and cozy presentation for every moment.',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="glass rounded-3xl p-6 shadow-soft transition hover:shadow-glow"
              >
                <div className="font-display text-lg tracking-tight">
                  {card.title}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
