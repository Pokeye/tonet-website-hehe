import { Reveal } from '../Reveal'
import { FloralArtwork } from '../FloralArtwork'

export function AboutSection() {
  return (
    <section id="about" className="relative py-16 md:py-24">
      <div className="container-page">
        <Reveal>
          <div className="section-kicker">ABOUT</div>
          <h2 className="section-title mt-2">A soft boutique, made personal</h2>
        </Reveal>

        <div className="mt-10 grid items-center gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <div className="glass rounded-3xl p-7 shadow-soft md:p-10">
              <p className="text-sm leading-relaxed text-neutral-700 md:text-base">
                kopi is a small flower atelier inspired by quiet cafés, minimal
                Japanese/Korean design, and the feeling of receiving something
                made just for you. We craft bouquets with intentional spacing,
                soft color harmony, and gentle premium finishes.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-neutral-700 md:text-base">
                Every wrap is designed to feel like warmth — calm, elegant, and
                meaningful. Seasonal stems are chosen for freshness, movement,
                and that dreamy boutique softness.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  'Made-to-order arrangements',
                  'Minimal ribbon details',
                  'Soft pastel storytelling',
                  'Care tips included',
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/35 bg-antique/45 px-4 py-3 text-sm text-neutral-800 backdrop-blur"
                  >
                    <span className="mr-2 inline-block h-2 w-2 rounded-full bg-puce/60" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="md:col-span-6" delay={0.1}>
            <div className="relative">
              <FloralArtwork variant="sakura" className="h-[340px] md:h-[430px]" />
              <div className="pointer-events-none absolute inset-0 rounded-3xl bg-black/5" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
