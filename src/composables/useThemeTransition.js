export async function runThemeTransition(applyFn, event, prefersReducedMotion = false) {
  if (
    typeof document === 'undefined' ||
    prefersReducedMotion ||
    typeof document.startViewTransition !== 'function'
  ) {
    applyFn()
    return
  }

  const x = typeof event?.clientX === 'number' && event.clientX > 0
    ? event.clientX
    : window.innerWidth - 64
  const y = typeof event?.clientY === 'number' && event.clientY > 0
    ? event.clientY
    : 32

  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  )

  try {
    const transition = document.startViewTransition(() => {
      applyFn()
    })

    await transition.ready

    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${endRadius}px at ${x}px ${y}px)`
        ]
      },
      {
        duration: 500,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        pseudoElement: '::view-transition-new(root)'
      }
    )
  } catch (_) {
    applyFn()
  }
}
