import { galleryItems } from '../../data/content'
import { FloralArtwork } from '../FloralArtwork'
import { Reveal } from '../Reveal'

export function GallerySection() {
  return (
    <section id="gallery" className="relative py-16 md:py-24">
      <div className="container-page">
        <Reveal>
          <div className="section-kicker">GALLERY</div>
          <h2 className="section-title mt-2">A dreamy lookbook</h2>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-neutral-700 md:text-base">
            Minimal, calm, and floral — little moments from our bouquet styling.
          </p>
        </Reveal>

        <div className="mt-10 columns-2 gap-4 md:columns-3">
          {galleryItems.map((item, index) => {
            const tall = index % 3 === 1
            return (
              <div key={item.title} className="mb-4 break-inside-avoid">
                <Reveal delay={index * 0.03}>
                  <div className="group glass overflow-hidden rounded-3xl shadow-soft">
                    <div
                      className={
                        'relative overflow-hidden rounded-3xl ' +
                        (tall ? 'h-64 md:h-80' : 'h-52 md:h-60')
                      }
                    >
                      <div className="absolute inset-0 transition duration-700 group-hover:scale-[1.05]">
                        <FloralArtwork variant={item.variant} className="h-full" />
                      </div>
                      <div className="absolute inset-0 bg-black/5" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="glass rounded-2xl px-4 py-3">
                          <div className="text-sm font-medium text-neutral-900">
                            {item.title}
                          </div>
                          <div className="mt-0.5 text-xs text-neutral-700">
                            soft boutique mood
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
