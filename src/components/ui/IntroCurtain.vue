<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'

defineProps({
  c: { type: Object, required: true }
})

const emit = defineEmits(['complete'])
const visible = ref(false)
const progress = ref(0)
const curtainRef = ref(null)
const curvePathRef = ref(null)

let tl = null
let completed = false

const finishIntro = () => {
  if (completed) return
  completed = true
  try {
    sessionStorage.setItem('portfolio-intro-seen', '1')
  } catch (_) {}
  visible.value = false
  emit('complete')
}

const skipIntro = () => {
  if (tl) {
    tl.kill()
    tl = null
  }
  finishIntro()
}

const onKeyDown = (e) => {
  if (visible.value && e.key === 'Escape') {
    skipIntro()
  }
}

onMounted(() => {
  if (typeof window === 'undefined') {
    finishIntro()
    return
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let seen = false
  try {
    seen = sessionStorage.getItem('portfolio-intro-seen') === '1'
  } catch (_) {}

  if (reduced || seen) {
    finishIntro()
    return
  }

  visible.value = true
  window.addEventListener('keydown', onKeyDown)

  const counter = { val: 0 }
  const startSequence = () => {
    if (!curtainRef.value || completed) {
      finishIntro()
      return
    }

    tl = gsap.timeline()
    tl.to(counter, {
      val: 100,
      duration: 0.48,
      ease: 'power2.inOut',
      onUpdate: () => {
        progress.value = Math.round(counter.val)
      }
    })
      .to(
        curtainRef.value,
        {
          yPercent: -108,
          duration: 0.56,
          ease: 'power4.inOut',
          onStart: () => {
            window.setTimeout(() => {
              if (!completed) emit('complete')
            }, 240)
          }
        },
        '+=0.04'
      )
      .to(
        curvePathRef.value,
        {
          attr: { d: 'M0,0 L1440,0 L1440,0 Q720,0 0,0 Z' },
          duration: 0.52,
          ease: 'power3.inOut'
        },
        '<'
      )
      .call(() => {
        completed = true
        try {
          sessionStorage.setItem('portfolio-intro-seen', '1')
        } catch (_) {}
        visible.value = false
      })
  }

  if (document.fonts && document.fonts.ready) {
    Promise.race([
      document.fonts.ready,
      new Promise((resolve) => window.setTimeout(resolve, 450))
    ]).then(startSequence)
  } else {
    startSequence()
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
  if (tl) {
    tl.kill()
    tl = null
  }
})
</script>

<template>
  <div
    v-if="visible"
    ref="curtainRef"
    class="fixed inset-0 z-[400] inverted-ink-band flex flex-col justify-between p-6 sm:p-10 select-none cursor-pointer"
    role="presentation"
    @click="skipIntro"
  >
    <div class="flex items-center justify-between font-mono text-xs text-[var(--band-ink-muted)]">
      <span class="font-bold tracking-tight">FARID EKA<span class="text-[var(--brand-coral)]">;</span></span>
      <button
        type="button"
        class="px-3 py-1.5 rounded-lg border border-[var(--band-border)] text-[var(--band-ink)] hover:border-[var(--brand-coral)] transition-colors font-mono text-[11px] font-bold"
        @click.stop="skipIntro"
      >
        {{ c.introSkip }}
      </button>
    </div>

    <div class="max-w-[1220px] w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-6">
      <div>
        <p class="font-mono text-xs text-[var(--brand-mint)] font-bold mb-2">
          {{ c.introSubtitle }}
        </p>
        <p class="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-[var(--band-ink)]">
          Farid Eka <span class="fraunces-accent text-[var(--brand-coral)]">Aprilian</span>
        </p>
      </div>

      <div class="font-mono text-5xl sm:text-7xl font-black tabular-nums text-[var(--band-ink)] leading-none">
        <span class="fraunces-accent">{{ String(progress).padStart(2, '0') }}</span>
        <span class="text-lg text-[var(--brand-coral)] ml-1">%</span>
      </div>
    </div>

    <div class="font-mono text-[11px] text-[var(--band-ink-muted)] flex justify-between items-center">
      <span>{{ c.quickStatsRole }}</span>
      <span>Depok / Jakarta</span>
    </div>

    <svg
      aria-hidden="true"
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      class="absolute left-0 right-0 top-[99.5%] w-full h-[90px] sm:h-[130px] pointer-events-none"
    >
      <path
        ref="curvePathRef"
        d="M0,0 L1440,0 L1440,40 Q720,160 0,40 Z"
        fill="var(--band-bg)"
      />
    </svg>
  </div>
</template>
