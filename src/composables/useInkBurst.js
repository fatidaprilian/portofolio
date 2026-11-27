export function spawnInkBurst(event) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  let x = event?.clientX
  let y = event?.clientY

  if ((!x && !y) || (x === 0 && y === 0)) {
    const target = event?.currentTarget
    if (target && typeof target.getBoundingClientRect === 'function') {
      const rect = target.getBoundingClientRect()
      x = rect.left + rect.width / 2
      y = rect.top + rect.height / 2
    } else {
      return
    }
  }

  const ring = document.createElement('span')
  ring.className = 'ink-burst-ring'
  ring.setAttribute('aria-hidden', 'true')
  ring.style.left = `${x}px`
  ring.style.top = `${y}px`
  document.body.appendChild(ring)

  const cleanup = () => {
    if (ring.parentNode) ring.parentNode.removeChild(ring)
  }

  ring.addEventListener('animationend', cleanup, { once: true })
  window.setTimeout(cleanup, 520)
}
