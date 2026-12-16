<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useScrollMotion } from '../../composables/useScrollMotion'

const props = defineProps({
  items: { type: Array, required: true },
  secondaryItems: { type: Array, default: () => [] }
})

const { scrollVelocity, prefersReducedMotion } = useScrollMotion()
const hostRef = ref(null)
const trackTopRef = ref(null)
const trackBottomRef = ref(null)
const firstTopGroupRef = ref(null)
const firstBottomGroupRef = ref(null)
const isPaused = ref(false)
const isVisible = ref(true)

let rafId = null
let resizeObserver = null
let intersectionObserver = null
let lastTime = 0
let topOffsetPx = 0
let bottomOffsetPx = 0
let topWidth = 0
let bottomWidth = 0
let smoothedVelocity = 0

const measureGroupWidths = () => {
  if (firstTopGroupRef.value) {
    const w = firstTopGroupRef.value.getBoundingClientRect().width
    if (w > 0) topWidth = w
  }
  if (firstBottomGroupRef.value) {
    const w = firstBottomGroupRef.value.getBoundingClientRect().width
    if (w > 0) bottomWidth = w
  }
}

const tick = (now) => {
  if (prefersReducedMotion.value || !isVisible.value || !trackTopRef.value || document.hidden) {
    rafId = null
    lastTime = 0
    return
  }

  if (!lastTime) lastTime = now
  const dt = Math.min(0.05, (now - lastTime) / 1000)
  lastTime = now

  if (topWidth <= 0 || (props.secondaryItems.length && bottomWidth <= 0)) {
    measureGroupWidths()
  }

  smoothedVelocity += (scrollVelocity.value - smoothedVelocity) * 0.12

  const isCompactViewport = typeof window !== 'undefined' && window.innerWidth < 768

  if (!isPaused.value) {
    const boost = isCompactViewport
      ? Math.min(70, Math.abs(smoothedVelocity) * 6)
      : Math.min(240, Math.abs(smoothedVelocity) * 14)
    if (topWidth > 0) {
      topOffsetPx = ((topOffsetPx + (42 + boost) * dt) % topWidth + topWidth) % topWidth
    }
    if (bottomWidth > 0) {
      bottomOffsetPx = ((bottomOffsetPx + (30 + boost * 0.72) * dt) % bottomWidth + bottomWidth) % bottomWidth
    }
  }

  const skew = isPaused.value || isCompactViewport
    ? 0
    : Math.max(-2.2, Math.min(2.2, smoothedVelocity * 0.1))

  trackTopRef.value.style.transform = `translate3d(${-topOffsetPx.toFixed(2)}px, 0, 0) skewX(${skew.toFixed(2)}deg)`
  if (trackBottomRef.value && bottomWidth > 0) {
    trackBottomRef.value.style.transform = `translate3d(${-(bottomWidth - bottomOffsetPx).toFixed(2)}px, 0, 0) skewX(${(-skew * 0.75).toFixed(2)}deg)`
  }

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
  [() => props.items, () => props.secondaryItems],
  async () => {
    await nextTick()
    measureGroupWidths()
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
  measureGroupWidths()

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(measureGroupWidths)
  }

  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(measureGroupWidths)
    if (firstTopGroupRef.value) resizeObserver.observe(firstTopGroupRef.value)
    if (firstBottomGroupRef.value) resizeObserver.observe(firstBottomGroupRef.value)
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
    class="bg-[var(--surface-panel)] text-[var(--ink-primary)] border-y border-[var(--border-hairline)] overflow-x-clip relative z-10 select-none touch-pan-y"
    @mouseenter="isPaused = true"
    @mouseleave="isPaused = false"
    @focusin="isPaused = true"
    @focusout="isPaused = false"
  >
    <div
      v-if="prefersReducedMotion"
      class="max-w-[1260px] mx-auto px-5 py-4 flex flex-col gap-2.5 items-center"
    >
      <div class="flex flex-wrap items-center justify-center gap-x-3.5 sm:gap-x-6 gap-y-2 text-sm sm:text-base font-semibold">
        <template v-for="(item, idx) in items" :key="item">
          <span>{{ item }}</span>
          <span v-if="idx < items.length - 1" class="fraunces-accent text-lg text-[var(--accent-primary-text)]" aria-hidden="true">;</span>
        </template>
      </div>
      <div
        v-if="secondaryItems.length"
        class="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs font-mono text-[var(--ink-muted)]"
      >
        <span v-for="tech in secondaryItems" :key="tech">{{ tech }}</span>
      </div>
    </div>

    <div v-else class="divide-y divide-[var(--border-hairline)]">
      <!-- Primary Editorial Rail -->
      <div class="py-3.5 overflow-hidden">
        <div ref="trackTopRef" class="w-max flex whitespace-nowrap will-change-transform">
          <div
            v-for="copyIdx in 3"
            :key="`top-${copyIdx}`"
            :ref="copyIdx === 1 ? (el) => { firstTopGroupRef = el } : undefined"
            :aria-hidden="copyIdx > 1 ? 'true' : undefined"
            class="flex items-center shrink-0 gap-5 sm:gap-12 pr-5 sm:pr-12 text-sm sm:text-base font-semibold tracking-tight"
          >
            <template v-for="item in items" :key="`${copyIdx}-${item}`">
              <span class="inline-flex items-center gap-5 sm:gap-12">
                <span>{{ item }}</span>
                <span class="fraunces-accent text-lg text-[var(--accent-primary-text)]" aria-hidden="true">;</span>
              </span>
            </template>
          </div>
        </div>
      </div>

      <!-- Secondary Counter-Scrolling Mono Rail -->
      <div v-if="secondaryItems.length" class="py-2.5 bg-[var(--surface-subtle)]/55 overflow-hidden">
        <div ref="trackBottomRef" class="w-max flex whitespace-nowrap will-change-transform">
          <div
            v-for="copyIdx in 3"
            :key="`bot-${copyIdx}`"
            :ref="copyIdx === 1 ? (el) => { firstBottomGroupRef = el } : undefined"
            :aria-hidden="copyIdx > 1 ? 'true' : undefined"
            class="flex items-center shrink-0 gap-4 sm:gap-10 pr-4 sm:pr-10 font-mono text-xs font-medium text-[var(--ink-muted)]"
          >
            <template v-for="tech in secondaryItems" :key="`b-${copyIdx}-${tech}`">
              <span class="inline-flex items-center gap-4 sm:gap-10">
                <span>{{ tech }}</span>
                <span class="text-[var(--accent-select)]" aria-hidden="true">/</span>
              </span>
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
