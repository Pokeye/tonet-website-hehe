import { motion } from 'framer-motion'
import { featuredBouquets } from '../../data/content'
import { FloralArtwork } from '../FloralArtwork'
import { Reveal } from '../Reveal'

export function FeaturedSection() {
  return (
    <section id="featured" className="relative py-16 md:py-24">
      <div className="container-page">
        <Reveal>
          <div className="section-kicker">FEATURED</div>
          <h2 className="section-title mt-2">Featured bouquets</h2>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-neutral-700 md:text-base">
            A small selection of calm, premium arrangements — curated for soft
            gifting and cozy spaces.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {featuredBouquets.map((b, idx) => (
            <Reveal key={b.name} delay={idx * 0.06}>
              <motion.article
                className="group glass overflow-hidden rounded-3xl shadow-soft"
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
              >
                <div className="relative p-4">
                  <div className="overflow-hidden rounded-3xl">
                    <div className="transition duration-700 group-hover:scale-[1.04]">
                      <FloralArtwork variant={b.variant} className="h-52" />
                    </div>
                  </div>

                  <div className="mt-5 px-2 pb-3">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl tracking-tight">
                        {b.name}
                      </h3>
                      <div className="rounded-full bg-puce/15 px-3 py-1 text-xs font-medium text-neutral-800">
                        {b.price}
                      </div>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                      {b.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between">
                      <button
                        type="button"
                        className="btn-ghost"
                        data-cursor="hover"
                      >
                        View Details
                      </button>
                      <button
                        type="button"
                        className="btn-primary"
                        data-cursor="hover"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
