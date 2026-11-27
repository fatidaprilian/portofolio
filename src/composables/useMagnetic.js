import gsap from 'gsap'

/**
 * Binds subtle cursor-follow magnetic pull on fine-pointer desktop devices only.
 * Clamped to maxOffset px so click targets remain predictable and accessible.
 */
export function bindMagnetic(el, { strength = 0.22, maxOffset = 7 } = {}) {
  if (typeof window === 'undefined' || !el) return () => {}

  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!isFinePointer || isReduced) return () => {}

  const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' })
  const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' })

  const clamp = (val) => Math.max(-maxOffset, Math.min(maxOffset, val))

  const onPointerMove = (e) => {
    const rect = el.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength
    xTo(clamp(dx))
    yTo(clamp(dy))
  }

  const reset = () => {
    xTo(0)
    yTo(0)
  }

  el.addEventListener('pointermove', onPointerMove)
  el.addEventListener('pointerleave', reset)
  el.addEventListener('pointercancel', reset)
  el.addEventListener('blur', reset)

  return () => {
    el.removeEventListener('pointermove', onPointerMove)
    el.removeEventListener('pointerleave', reset)
    el.removeEventListener('pointercancel', reset)
    el.removeEventListener('blur', reset)
    gsap.set(el, { x: 0, y: 0 })
  }
}
