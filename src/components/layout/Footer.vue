<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { ArrowUp } from 'lucide-vue-next'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { bindMagnetic } from '../../composables/useMagnetic'

gsap.registerPlugin(ScrollTrigger)

defineProps({
  c: { type: Object, required: true },
  currentYear: { type: Number, required: true }
})

const emit = defineEmits(['scrollToTop'])
const footerRef = ref(null)
const wordmarkRef = ref(null)
const topBtnRef = ref(null)

let cleanupMagnetic = null
let mm = null

onMounted(() => {
  if (topBtnRef.value) {
    cleanupMagnetic = bindMagnetic(topBtnRef.value, { strength: 0.25, maxOffset: 6 })
  }

  if (footerRef.value && wordmarkRef.value) {
    mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        wordmarkRef.value,
        { yPercent: 20, opacity: 0.35 },
        {
          yPercent: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.value,
            start: 'top 95%',
            end: 'bottom bottom',
            scrub: 0.4
          }
        }
      )
    })
  }
})

onUnmounted(() => {
  if (cleanupMagnetic) cleanupMagnetic()
  if (mm) {
    mm.revert()
    mm = null
  }
})
</script>

<template>
  <footer
    ref="footerRef"
    class="border-t border-[var(--border-hairline)] bg-[var(--surface-panel)] pt-8 pb-[calc(1.5rem+env(safe-area-inset-bottom))] px-5 sm:px-10 relative z-10 overflow-hidden"
    role="contentinfo"
  >
    <div class="max-w-[1260px] mx-auto flex flex-col gap-8">
      <div class="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm font-medium text-[var(--ink-muted)]">
        <div class="font-mono text-xs tabular-nums">
          <span>© {{ currentYear }} <strong class="text-[var(--ink-primary)] font-semibold">Farid Eka Aprilian</strong></span>
        </div>

        <button
          ref="topBtnRef"
          type="button"
          class="btn-studio-secondary min-h-[44px] px-4 py-2 font-mono text-xs font-semibold"
          @click="emit('scrollToTop')"
          :aria-label="c.footerBackToTopAria"
        >
          <ArrowUp class="w-3.5 h-3.5" aria-hidden="true" />
          <span>{{ c.backToTop }}</span>
        </button>
      </div>

      <!-- Monumental Colophon Wordmark -->
      <div class="border-t border-[var(--border-hairline)] pt-5 overflow-hidden select-none" aria-hidden="true">
        <div
          ref="wordmarkRef"
          class="font-black tracking-[-0.05em] leading-[0.88] text-[var(--ink-primary)] whitespace-nowrap will-change-transform"
          style="font-size: clamp(1.85rem, 10.6vw, 9.2rem);"
        >
          FARID EKA<span class="text-[var(--accent-primary-text)]">;</span>
        </div>
      </div>
    </div>
  </footer>
</template>
