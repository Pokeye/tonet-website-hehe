import { Reveal } from '../Reveal'
import { FiInstagram, FiMail, FiMapPin } from 'react-icons/fi'

export function ContactSection() {
  return (
    <section id="contact" className="relative pb-16 pt-16 md:pb-20 md:pt-24">
      <div className="container-page">
        <Reveal>
          <div className="section-kicker">CONTACT</div>
          <h2 className="section-title mt-2">Let’s craft something meaningful</h2>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-neutral-700 md:text-base">
            Tell us the mood, the moment, and any colors you love — we’ll reply
            with a gentle proposal.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <form
              className="glass rounded-3xl p-7 shadow-soft md:p-10"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid gap-4 md:grid-cols-2">
                <label className="text-sm">
                  <span className="text-neutral-800">Name</span>
                  <input
                    className="mt-2 w-full rounded-2xl border border-white/35 bg-antique/60 px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-500 shadow-sm outline-none transition focus:border-puce/55"
                    placeholder="Your name"
                    type="text"
                    autoComplete="name"
                  />
                </label>

                <label className="text-sm">
                  <span className="text-neutral-800">Email</span>
                  <input
                    className="mt-2 w-full rounded-2xl border border-white/35 bg-antique/60 px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-500 shadow-sm outline-none transition focus:border-puce/55"
                    placeholder="you@domain.com"
                    type="email"
                    autoComplete="email"
                  />
                </label>
              </div>

              <label className="mt-4 block text-sm">
                <span className="text-neutral-800">Message</span>
                <textarea
                  className="mt-2 min-h-32 w-full resize-none rounded-2xl border border-white/35 bg-antique/60 px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-500 shadow-sm outline-none transition focus:border-puce/55"
                  placeholder="Share the occasion, preferred palette, and delivery date…"
                />
              </label>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button type="submit" className="btn-primary" data-cursor="hover">
                  Send Message
                </button>
                <button type="button" className="btn-ghost" data-cursor="hover">
                  Request a Quote
                </button>
              </div>

              <p className="mt-5 text-xs text-neutral-600">
                This demo form doesn’t send email yet — it’s just the UI.
              </p>
            </form>
          </Reveal>

          <Reveal className="md:col-span-5" delay={0.1}>
            <div className="glass rounded-3xl p-7 shadow-soft md:p-10">
              <div className="font-display text-xl tracking-tight">Find us</div>

              <div className="mt-4 grid gap-3 text-sm text-neutral-700">
                <div className="flex items-start gap-3">
                  <FiMapPin className="mt-0.5 text-puce" />
                  <span>Quiet studio pickup — by appointment</span>
                </div>
                <div className="flex items-start gap-3">
                  <FiMail className="mt-0.5 text-puce" />
                  <span>hello@kopi.flowers</span>
                </div>
                <div className="flex items-start gap-3">
                  <FiInstagram className="mt-0.5 text-puce" />
                  <span>@kopi.atelier</span>
                </div>
              </div>

              <div className="mt-8 rounded-3xl border border-white/35 bg-gradient-to-br from-antique via-antique/70 to-puce/10 p-6 shadow-sm">
                <div className="text-xs font-medium tracking-[0.2em] text-puce">
                  HOURS
                </div>
                <div className="mt-2 text-sm text-neutral-800">
                  Mon–Sat • 10:00 — 18:00
                </div>
                <div className="mt-1 text-xs text-neutral-600">
                  Seasonal availability varies.
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <footer className="mt-14 border-t border-puce/20 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-neutral-700 md:flex-row">
            <div className="font-display text-lg tracking-tight">kopi</div>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="rounded-full border border-puce/25 bg-antique/50 px-4 py-2 text-xs transition hover:bg-antique/70 hover:text-puce"
                data-cursor="hover"
              >
                Instagram
              </a>
              <a
                href="#"
                className="rounded-full border border-puce/25 bg-antique/50 px-4 py-2 text-xs transition hover:bg-antique/70 hover:text-puce"
                data-cursor="hover"
              >
                Pinterest
              </a>
              <a
                href="#"
                className="rounded-full border border-puce/25 bg-antique/50 px-4 py-2 text-xs transition hover:bg-antique/70 hover:text-puce"
                data-cursor="hover"
              >
                TikTok
              </a>
            </div>
            <div className="text-xs text-neutral-600">kopi © 2026</div>
          </div>
        </footer>
      </div>
    </section>
  )
}
