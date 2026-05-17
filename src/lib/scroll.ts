export const NAV_HEIGHT_PX = 76

export function scrollToId(id: string) {
  const element = document.getElementById(id)
  if (!element) return

  const y = element.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT_PX

  window.scrollTo({
    top: Math.max(0, y),
    behavior: 'smooth',
  })
}

export function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false
}
