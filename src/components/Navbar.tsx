import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { navItems } from '../data/content'
import { scrollToId } from '../lib/scroll'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const linkClass = useMemo(
    () =>
      'text-sm transition hover:text-puce focus-visible:outline-none data-[active=true]:text-puce',
    [],
  )

  const onNav = (id: string) => {
    scrollToId(id)
    setOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="container-page">
        <motion.div
          className={
            'mt-4 flex items-center justify-between rounded-2xl px-4 py-3 md:px-6 ' +
            (scrolled
              ? 'glass shadow-soft'
              : 'border border-transparent bg-transparent')
          }
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.21, 0.8, 0.22, 1] }}
        >
          <button
            type="button"
            onClick={() => onNav('home')}
            className="flex items-baseline gap-2 rounded-xl px-2 py-1 text-left focus-visible:outline-none"
            data-cursor="hover"
          >
            <span className="font-display text-xl tracking-tight">kopi</span>
            <span className="text-xs font-medium text-puce">flower atelier</span>
          </button>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNav(item.id)}
                className={linkClass}
                data-cursor="hover"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onNav('featured')}
              className="btn-primary"
              data-cursor="hover"
            >
              Shop Collection
            </button>
          </nav>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-xl border border-puce/25 bg-antique/30 p-2 backdrop-blur transition hover:bg-antique/60 md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            data-cursor="hover"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </motion.div>

        <AnimatePresence>
          {open ? (
            <motion.div
              className="md:hidden"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <div className="mt-3 rounded-2xl glass p-3 shadow-soft">
                <div className="flex flex-col gap-1">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onNav(item.id)}
                      className="rounded-xl px-4 py-3 text-left text-sm transition hover:bg-antique/60 hover:text-puce"
                      data-cursor="hover"
                    >
                      {item.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => onNav('featured')}
                    className="btn-primary mt-2"
                    data-cursor="hover"
                  >
                    Shop Collection
                  </button>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  )
}
