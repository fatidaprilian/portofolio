<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { ArrowDown, BookOpen, MessageSquare } from 'lucide-vue-next'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import HeroInteractiveCanvas from '../visuals/HeroInteractiveCanvas.vue'
import { bindMagnetic } from '../../composables/useMagnetic'
import { spawnInkBurst } from '../../composables/useInkBurst'
import { useTactileSound } from '../../composables/useTactileSound'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps({
  c: { type: Object, required: true },
  introReady: { type: Boolean, default: true }
})

const emit = defineEmits(['goToSection'])
const sectionRef = ref(null)
const cardWrapRef = ref(null)
const cardStageRef = ref(null)
const sheenRef = ref(null)
const primaryCtaRef = ref(null)
const secondaryCtaRef = ref(null)

const { playClick } = useTactileSound()

let mm = null
let entrancePlayed = false
let cleanups = []

const playEntrance = () => {
  if (entrancePlayed || !sectionRef.value) return
  entrancePlayed = true

  mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const root = sectionRef.value
    if (!root) return

    const lines = root.querySelectorAll('[data-hero-line]')
    const bubble = root.querySelector('[data-hero-bubble]')
    const copyEl = root.querySelector('[data-hero-copy]')
    const actionsEl = root.querySelector('[data-hero-actions]')
    const cardEl = root.querySelector('[data-hero-card]')
    const stamps = root.querySelectorAll('[data-hero-stamp]')
    const contentEl = root.querySelector('[data-hero-content]')

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    if (bubble) tl.from(bubble, { y: 16, opacity: 0, duration: 0.45 })
    if (lines.length) {
      tl.from(lines, { yPercent: 115, duration: 0.72, stagger: 0.1 }, '-=0.25')
    }
    if (copyEl) tl.from(copyEl, { y: 16, opacity: 0, duration: 0.5 }, '-=0.45')
    if (actionsEl) tl.from(actionsEl, { y: 12, opacity: 0, duration: 0.45 }, '-=0.35')
    if (cardEl) tl.from(cardEl, { y: 26, opacity: 0, rotation: 4, duration: 0.72 }, '-=0.55')
    if (stamps.length) {
      tl.from(stamps, { scale: 0.7, opacity: 0, duration: 0.42, stagger: 0.08, ease: 'back.out(1.7)' }, '-=0.35')
    }

    if (cardEl) {
      gsap.fromTo(
        cardEl,
        { yPercent: 0, rotation: 1.5 },
        {
          yPercent: -8,
          rotation: -1.5,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        }
      )
    }

    if (contentEl) {
      gsap.to(contentEl, {
        yPercent: -4,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      })
    }
  })
}

const bindHeroCardTilt = () => {
  if (typeof window === 'undefined' || !cardWrapRef.value || !cardStageRef.value) return
  const isFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!isFine || isReduced) return

  const stage = cardStageRef.value
  const wrap = cardWrapRef.value
  const sheen = sheenRef.value

  const rxTo = gsap.quickTo(stage, 'rotationX', { duration: 0.35, ease: 'power3.out' })
  const ryTo = gsap.quickTo(stage, 'rotationY', { duration: 0.35, ease: 'power3.out' })
  const sxTo = sheen ? gsap.quickTo(sheen, 'xPercent', { duration: 0.35, ease: 'power3.out' }) : null
  const syTo = sheen ? gsap.quickTo(sheen, 'yPercent', { duration: 0.35, ease: 'power3.out' }) : null

  const onMove = (e) => {
    const rect = wrap.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    rxTo(-ny * 6)
    ryTo(nx * 6)
    if (sxTo && syTo) {
      sxTo(nx * 35)
      syTo(ny * 35)
    }
  }

  const onLeave = () => {
    rxTo(0)
    ryTo(0)
    if (sxTo && syTo) {
      sxTo(0)
      syTo(0)
    }
  }

  wrap.addEventListener('pointermove', onMove)
  wrap.addEventListener('pointerleave', onLeave)
  wrap.addEventListener('pointercancel', onLeave)

  cleanups.push(() => {
    wrap.removeEventListener('pointermove', onMove)
    wrap.removeEventListener('pointerleave', onLeave)
    wrap.removeEventListener('pointercancel', onLeave)
  })
}

const onStampTap = (e) => {
  playClick()
  spawnInkBurst(e)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  gsap.fromTo(
    e.currentTarget,
    { scale: 0.92 },
    { scale: 1, duration: 0.36, ease: 'elastic.out(1, 0.4)' }
  )
}

const onActionClick = (sectionId, event) => {
  spawnInkBurst(event)
  playClick()
  emit('goToSection', sectionId)
}

watch(
  () => props.introReady,
  (ready) => {
    if (ready) playEntrance()
  }
)

onMounted(() => {
  if (props.introReady) {
    playEntrance()
  }
  bindHeroCardTilt()
  if (primaryCtaRef.value) {
    cleanups.push(bindMagnetic(primaryCtaRef.value, { strength: 0.22, maxOffset: 7 }))
  }
  if (secondaryCtaRef.value) {
    cleanups.push(bindMagnetic(secondaryCtaRef.value, { strength: 0.22, maxOffset: 7 }))
  }
})

onUnmounted(() => {
  if (mm) {
    mm.revert()
    mm = null
  }
  cleanups.forEach((fn) => fn())
  cleanups = []
})
</script>

<template>
  <section
    id="home"
    ref="sectionRef"
    class="relative min-h-[calc(100dvh-64px)] flex items-center overflow-x-clip pt-10 pb-14 md:py-16"
    aria-labelledby="home-heading"
  >
    <HeroInteractiveCanvas :hostRef="sectionRef" />

    <div class="section-container w-full">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

        <div data-hero-content class="lg:col-span-7 flex flex-col items-start will-change-transform">
          <div
            data-hero-bubble
            class="speech-bubble mb-6 max-w-lg inline-flex items-center gap-3 bg-[var(--surface-panel)] border-[1.5px] border-[var(--comic-border)] shadow-comic"
          >
            <span class="w-2.5 h-2.5 rounded-full bg-[var(--brand-mint)] border border-[var(--comic-border)] shrink-0 animate-pulse" aria-hidden="true"></span>
            <span class="font-sans text-xs sm:text-sm font-bold text-[var(--ink-primary)]">
              {{ c.availabilityStatus }}
            </span>
          </div>

          <h1 id="home-heading" class="display-hero mb-4">
            <span class="block overflow-hidden">
              <span data-hero-line class="inline-block">
                <span>{{ c.coverHeadline[0].replace(';', '') }}</span><span class="text-[var(--brand-coral-text)] inline-block font-black hero-semicolon-blink">;</span>
              </span>
            </span>
            <span class="block overflow-hidden mt-2">
              <span data-hero-line class="inline-block fraunces-accent text-2xl sm:text-3xl md:text-4xl text-[var(--brand-mint-text)]">
                {{ c.coverHeadline[1] }}
              </span>
            </span>
          </h1>

          <p data-hero-copy class="text-[var(--ink-muted)] text-base sm:text-lg font-normal max-w-xl leading-relaxed mb-8">
            {{ c.coverBody }}
          </p>

          <div data-hero-actions class="flex flex-wrap gap-4 items-center">
            <button
              ref="primaryCtaRef"
              type="button"
              class="btn-comic-primary text-sm sm:text-base py-3 px-6 min-h-[44px]"
              :data-cursor="c.worksLabel"
              @click="onActionClick('works', $event)"
            >
              <BookOpen class="w-4 h-4" aria-hidden="true" />
              <span>{{ c.ctaView }}</span>
              <ArrowDown class="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              ref="secondaryCtaRef"
              type="button"
              class="btn-comic-secondary text-sm sm:text-base py-3 px-6 min-h-[44px]"
              :data-cursor="c.contactLabel"
              @click="onActionClick('contact', $event)"
            >
              <MessageSquare class="w-4 h-4 text-[var(--brand-coral)]" aria-hidden="true" />
              <span>{{ c.ctaContact }}</span>
            </button>
          </div>
        </div>

        <div class="lg:col-span-5 flex justify-center lg:justify-end">
          <div
            ref="cardWrapRef"
            class="relative w-full max-w-[320px] sm:max-w-[350px]"
            style="perspective: 900px;"
          >
            <!-- Print Crop Marks -->
            <span aria-hidden="true" class="hidden sm:block absolute -top-3 -left-3 font-mono text-xs font-bold text-[var(--ink-muted)]/60 select-none">+</span>
            <span aria-hidden="true" class="hidden sm:block absolute -bottom-3 -right-3 font-mono text-xs font-bold text-[var(--ink-muted)]/60 select-none">+</span>

            <div ref="cardStageRef" class="relative will-change-transform" style="transform-style: preserve-3d;">
              <div
                data-hero-card
                class="comic-panel relative overflow-hidden p-4 bg-[var(--surface-panel)] border-[1.5px] border-[var(--comic-border)] shadow-comic-lg rounded-2xl will-change-transform"
                style="transform: rotate(1.5deg);"
              >
                <div
                  ref="sheenRef"
                  aria-hidden="true"
                  class="pointer-events-none absolute -inset-1/2 opacity-20"
                  style="background: radial-gradient(circle at center, var(--brand-sun) 0%, transparent 55%);"
                />

                <div class="relative w-full aspect-[4/4.5] rounded-xl overflow-hidden border-[1.5px] border-[var(--comic-border)] bg-[var(--surface-subtle)] mb-3">
                  <img
                    src="/avatar-github.jpg"
                    alt="Farid Eka Aprilian"
                    class="w-full h-full object-cover"
                    fetchpriority="high"
                  />
                </div>

                <div class="relative px-1 pt-1 flex items-center justify-between gap-3">
                  <div class="min-w-0">
                    <p class="text-base font-black text-[var(--ink-primary)] tracking-tight truncate">Farid Eka Aprilian</p>
                    <p class="text-xs text-[var(--ink-muted)] font-medium truncate">{{ c.quickStatsRole }}</p>
                  </div>
                  <div
                    aria-hidden="true"
                    class="w-8 h-8 rounded-full bg-[var(--brand-sun)] border border-[var(--comic-border)] flex items-center justify-center text-[var(--ink-on-sun)] font-black text-xs shadow-[1px_1px_0px_var(--shadow-ink)] shrink-0"
                  >
                    FEA
                  </div>
                </div>
              </div>

              <!-- Tactile Floating Studio Stamp -->
              <button
                type="button"
                data-hero-stamp
                class="hidden sm:inline-flex items-center gap-1.5 absolute -right-4 bottom-20 px-2.5 py-1 rounded-lg bg-[var(--brand-mint)] text-[var(--ink-on-mint)] border-[1.5px] border-[var(--comic-border)] shadow-[2px_2px_0px_var(--shadow-ink)] font-mono text-[11px] font-black rotate-3 cursor-pointer"
                @click="onStampTap"
              >
                {{ c.heroStampGpa }}
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>
