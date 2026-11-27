<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
  hostRef: { type: Object, default: null }
})

const canvasRef = ref(null)

let ctx = null
let rafId = null
let resizeObserver = null
let intersectionObserver = null
let themeObserver = null
let isVisible = true
let isReduced = false
let dots = []
let width = 0
let height = 0
let dpr = 1
let palette = { base: '#1E2132', coral: '#E02850', mint: '#38B28B', sun: '#FFC038' }

const pointer = { x: -9999, y: -9999, active: false }
const shockwaves = []

const readThemePalette = () => {
  if (typeof window === 'undefined') return
  const styles = getComputedStyle(document.documentElement)
  palette = {
    base: styles.getPropertyValue('--comic-border').trim() || '#1E2132',
    coral: styles.getPropertyValue('--brand-coral').trim() || '#E02850',
    mint: styles.getPropertyValue('--brand-mint').trim() || '#38B28B',
    sun: styles.getPropertyValue('--brand-sun').trim() || '#FFC038'
  }
}

const buildGrid = () => {
  const canvas = canvasRef.value
  if (!canvas) return
  const rect = canvas.parentElement?.getBoundingClientRect()
  width = Math.max(320, Math.floor(rect?.width || window.innerWidth))
  height = Math.max(320, Math.floor(rect?.height || window.innerHeight))
  dpr = Math.min(window.devicePixelRatio || 1, 2)

  canvas.width = width * dpr
  canvas.height = height * dpr
  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`

  ctx = canvas.getContext('2d')
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

  const gap = width < 640 ? 32 : 28
  const cols = Math.ceil(width / gap)
  const rows = Math.ceil(height / gap)
  const offsetX = (width - (cols - 1) * gap) / 2
  const offsetY = (height - (rows - 1) * gap) / 2

  dots = []
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const bx = offsetX + c * gap
      const by = offsetY + r * gap
      const accentSlot = (r + c) % 3
      dots.push({
        bx,
        by,
        x: bx,
        y: by,
        vx: 0,
        vy: 0,
        accent: accentSlot === 0 ? 'coral' : accentSlot === 1 ? 'mint' : 'sun'
      })
    }
  }

  if (isReduced) drawStaticFrame()
}

const drawStaticFrame = () => {
  if (!ctx) return
  ctx.clearRect(0, 0, width, height)
  ctx.fillStyle = palette.base
  ctx.globalAlpha = 0.16
  for (let i = 0; i < dots.length; i += 1) {
    const d = dots[i]
    ctx.beginPath()
    ctx.arc(d.bx, d.by, 1.35, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
}

const tick = () => {
  if (!isVisible || document.hidden || isReduced || !ctx) {
    rafId = null
    return
  }

  ctx.clearRect(0, 0, width, height)

  for (let i = shockwaves.length - 1; i >= 0; i -= 1) {
    const sw = shockwaves[i]
    sw.radius += 14
    sw.alpha *= 0.93
    if (sw.alpha < 0.03 || sw.radius > Math.max(width, height)) {
      shockwaves.splice(i, 1)
    }
  }

  const influenceRadius = 155
  const spring = 0.12
  const friction = 0.78

  for (let i = 0; i < dots.length; i += 1) {
    const d = dots[i]
    let targetX = d.bx
    let targetY = d.by
    let proximity = 0

    if (pointer.active) {
      const dx = d.bx - pointer.x
      const dy = d.by - pointer.y
      const dist = Math.hypot(dx, dy)
      if (dist < influenceRadius && dist > 0.5) {
        const force = (1 - dist / influenceRadius) * 20
        targetX += (dx / dist) * force
        targetY += (dy / dist) * force
        proximity = Math.max(proximity, 1 - dist / influenceRadius)
      }
    }

    for (let s = 0; s < shockwaves.length; s += 1) {
      const sw = shockwaves[s]
      const dx = d.bx - sw.x
      const dy = d.by - sw.y
      const dist = Math.hypot(dx, dy)
      const band = Math.abs(dist - sw.radius)
      if (band < 48 && dist > 0.5) {
        const waveForce = (1 - band / 48) * 18 * sw.alpha
        targetX += (dx / dist) * waveForce
        targetY += (dy / dist) * waveForce
        proximity = Math.max(proximity, (1 - band / 48) * sw.alpha)
      }
    }

    d.vx = (d.vx + (targetX - d.x) * spring) * friction
    d.vy = (d.vy + (targetY - d.y) * spring) * friction
    d.x += d.vx
    d.y += d.vy

    const radius = 1.25 + proximity * 2.35
    ctx.fillStyle = proximity > 0.14 ? palette[d.accent] : palette.base
    ctx.globalAlpha = proximity > 0.14 ? 0.24 + proximity * 0.65 : 0.16
    ctx.beginPath()
    ctx.arc(d.x, d.y, radius, 0, Math.PI * 2)
    ctx.fill()
  }

  ctx.globalAlpha = 1
  rafId = requestAnimationFrame(tick)
}

const ensureRunning = () => {
  if (!isReduced && isVisible && !document.hidden && !rafId) {
    rafId = requestAnimationFrame(tick)
  }
}

const onPointerMove = (e) => {
  if (isReduced || !canvasRef.value) return
  const rect = canvasRef.value.getBoundingClientRect()
  pointer.x = e.clientX - rect.left
  pointer.y = e.clientY - rect.top
  pointer.active = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= rect.width && pointer.y <= rect.height
  ensureRunning()
}

const onPointerLeave = () => {
  pointer.active = false
}

const onPointerDown = (e) => {
  if (isReduced || !canvasRef.value) return
  const rect = canvasRef.value.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
    shockwaves.push({ x, y, radius: 8, alpha: 1 })
    ensureRunning()
  }
}

const onVisibilityChange = () => {
  if (document.hidden && rafId) {
    cancelAnimationFrame(rafId)
    rafId = null
  } else {
    ensureRunning()
  }
}

onMounted(() => {
  if (typeof window === 'undefined') return
  isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  readThemePalette()
  buildGrid()

  themeObserver = new MutationObserver(() => {
    readThemePalette()
    if (isReduced) drawStaticFrame()
  })
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  })

  if (canvasRef.value?.parentElement && typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => buildGrid())
    resizeObserver.observe(canvasRef.value.parentElement)
  }

  if (canvasRef.value && typeof IntersectionObserver !== 'undefined') {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
        if (!isVisible && rafId) {
          cancelAnimationFrame(rafId)
          rafId = null
        } else {
          ensureRunning()
        }
      },
      { threshold: 0.05 }
    )
    intersectionObserver.observe(canvasRef.value)
  }

  const host = props.hostRef?.value || window
  host.addEventListener('pointermove', onPointerMove, { passive: true })
  host.addEventListener('pointerleave', onPointerLeave, { passive: true })
  host.addEventListener('pointerdown', onPointerDown, { passive: true })
  document.addEventListener('visibilitychange', onVisibilityChange)

  if (isReduced) {
    drawStaticFrame()
  } else {
    ensureRunning()
  }
})

onUnmounted(() => {
  if (rafId) cancelAnimationFrame(rafId)
  if (resizeObserver) resizeObserver.disconnect()
  if (intersectionObserver) intersectionObserver.disconnect()
  if (themeObserver) themeObserver.disconnect()

  const host = props.hostRef?.value || window
  host.removeEventListener('pointermove', onPointerMove)
  host.removeEventListener('pointerleave', onPointerLeave)
  host.removeEventListener('pointerdown', onPointerDown)
  document.removeEventListener('visibilitychange', onVisibilityChange)
})
</script>

<template>
  <canvas
    ref="canvasRef"
    aria-hidden="true"
    class="absolute inset-0 w-full h-full pointer-events-none z-0"
  />
</template>
