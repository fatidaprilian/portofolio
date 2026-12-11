<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useScrollMotion } from '../../composables/useScrollMotion'

const props = defineProps({
  items: { type: Array, required: true }
})

const { scrollVelocity, prefersReducedMotion } = useScrollMotion()
const hostRef = ref(null)
const trackRef = ref(null)
const firstGroupRef = ref(null)
const isPaused = ref(false)
const isVisible = ref(true)

let rafId = null
let resizeObserver = null
let intersectionObserver = null
let lastTime = 0
let offsetPx = 0
let singleWidth = 0
let smoothedVelocity = 0

const measureGroupWidth = () => {
  const el = firstGroupRef.value
  if (!el) return
  const w = el.getBoundingClientRect().width
  if (w > 0) singleWidth = w
}

const tick = (now) => {
  if (prefersReducedMotion.value || !isVisible.value || !trackRef.value || document.hidden) {
    rafId = null
    lastTime = 0
    return
  }

  if (!lastTime) lastTime = now
  const dt = Math.min(0.05, (now - lastTime) / 1000)
  lastTime = now

  if (singleWidth <= 0) measureGroupWidth()

  smoothedVelocity += (scrollVelocity.value - smoothedVelocity) * 0.12

  if (!isPaused.value && singleWidth > 0) {
    const baseSpeed = 48
    const velocityBoost = Math.min(260, Math.abs(smoothedVelocity) * 14)
    offsetPx = ((offsetPx + (baseSpeed + velocityBoost) * dt) % singleWidth + singleWidth) % singleWidth
  }

  const skew = isPaused.value
    ? 0
    : Math.max(-2.5, Math.min(2.5, smoothedVelocity * 0.12))

  trackRef.value.style.transform = `translate3d(${-offsetPx.toFixed(2)}px, 0, 0) skewX(${skew.toFixed(2)}deg)`
  rafId = requestAnimationFrame(tick)
}

const ensureRunning = () => {
  if (!prefersReducedMotion.value && isVisible.value && !document.hidden && !rafId) {
    lastTime = 0
    rafId = requestAnimationFrame(tick)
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

watch(
  () => props.items,
  async () => {
    await nextTick()
    measureGroupWidth()
  }
)

watch(prefersReducedMotion, (reduced) => {
  if (reduced && rafId) {
    cancelAnimationFrame(rafId)
    rafId = null
  } else if (!reduced) {
    ensureRunning()
  }
})

onMounted(async () => {
  if (typeof window === 'undefined') return
  await nextTick()
  measureGroupWidth()

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(measureGroupWidth)
  }

  if (firstGroupRef.value && typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(measureGroupWidth)
    resizeObserver.observe(firstGroupRef.value)
  }

  if (hostRef.value && typeof IntersectionObserver !== 'undefined') {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible.value = entries[0]?.isIntersecting ?? true
        if (!isVisible.value && rafId) {
          cancelAnimationFrame(rafId)
          rafId = null
        } else if (isVisible.value) {
          ensureRunning()
        }
      },
      { threshold: 0.01 }
    )
    intersectionObserver.observe(hostRef.value)
  }

  document.addEventListener('visibilitychange', onVisibilityChange)
  ensureRunning()
})

onUnmounted(() => {
  if (rafId) cancelAnimationFrame(rafId)
  if (resizeObserver) resizeObserver.disconnect()
  if (intersectionObserver) intersectionObserver.disconnect()
  document.removeEventListener('visibilitychange', onVisibilityChange)
})
</script>

<template>
  <div
    ref="hostRef"
    class="bg-[var(--surface-subtle)] text-[var(--ink-primary)] border-y-[1.5px] border-[var(--comic-border)] py-3.5 overflow-x-clip relative z-10 select-none"
    @mouseenter="isPaused = true"
    @mouseleave="isPaused = false"
    @focusin="isPaused = true"
    @focusout="isPaused = false"
  >
    <div
      v-if="prefersReducedMotion"
      class="max-w-[1220px] mx-auto px-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-mono font-bold"
    >
      <template v-for="(item, idx) in items" :key="item">
        <span>{{ item }}</span>
        <span v-if="idx < items.length - 1" class="fraunces-accent text-base text-[var(--brand-coral-text)]" aria-hidden="true">;</span>
      </template>
    </div>

    <div
      v-else
      ref="trackRef"
      class="w-max flex whitespace-nowrap will-change-transform"
    >
      <div
        v-for="copyIdx in 3"
        :key="copyIdx"
        :ref="copyIdx === 1 ? (el) => { firstGroupRef = el } : undefined"
        :aria-hidden="copyIdx > 1 ? 'true' : undefined"
        class="flex items-center shrink-0 gap-7 sm:gap-10 pr-7 sm:pr-10 font-mono text-xs sm:text-sm font-bold tracking-tight"
      >
        <template v-for="item in items" :key="`${copyIdx}-${item}`">
          <span class="inline-flex items-center gap-7 sm:gap-10">
            <span>{{ item }}</span>
            <span class="fraunces-accent text-base text-[var(--brand-coral-text)]" aria-hidden="true">;</span>
          </span>
        </template>
      </div>
    </div>
  </div>
</template>
