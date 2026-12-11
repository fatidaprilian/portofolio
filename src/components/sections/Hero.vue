<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { ArrowDown, BookOpen, MessageSquare } from 'lucide-vue-next'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { bindMagnetic } from '../../composables/useMagnetic'

gsap.registerPlugin(ScrollTrigger)

defineProps({
  c: { type: Object, required: true }
})

const emit = defineEmits(['goToSection'])
const sectionRef = ref(null)
const cardWrapRef = ref(null)
const cardStageRef = ref(null)
const sheenRef = ref(null)
const primaryCtaRef = ref(null)
const secondaryCtaRef = ref(null)

let mm = null
let cleanups = []

const playEntrance = () => {
  if (!sectionRef.value) return

  mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const root = sectionRef.value
    if (!root) return

    const lines = root.querySelectorAll('[data-hero-line]')
    const badge = root.querySelector('[data-hero-badge]')
    const copyEl = root.querySelector('[data-hero-copy]')
    const actionsEl = root.querySelector('[data-hero-actions]')
    const cardEl = root.querySelector('[data-hero-card]')
    const contentEl = root.querySelector('[data-hero-content]')

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    if (badge) tl.from(badge, { y: 12, opacity: 0, duration: 0.4 })
    if (lines.length) {
      tl.from(lines, { yPercent: 115, duration: 0.65, stagger: 0.08 }, '-=0.2')
    }
    if (copyEl) tl.from(copyEl, { y: 14, opacity: 0, duration: 0.45 }, '-=0.4')
    if (actionsEl) tl.from(actionsEl, { y: 10, opacity: 0, duration: 0.4 }, '-=0.3')
    if (cardEl) tl.from(cardEl, { y: 20, opacity: 0, rotation: 3, duration: 0.65 }, '-=0.5')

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

onMounted(() => {
  playEntrance()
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
    class="relative min-h-[calc(100dvh-64px)] flex items-center overflow-x-clip pt-6 pb-10 md:py-16"
    aria-labelledby="home-heading"
  >
    <div class="section-container w-full">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">

        <div data-hero-content class="lg:col-span-7 flex flex-col items-start will-change-transform">
          <div
            data-hero-badge
            class="mb-5 inline-flex items-center gap-2.5 px-3 py-1.5 rounded-[6px] bg-[var(--surface-panel)] border border-[var(--comic-border)]"
          >
            <span class="w-2 h-2 rounded-full bg-[var(--brand-mint)] shrink-0" aria-hidden="true"></span>
            <span class="font-mono text-xs font-semibold text-[var(--ink-primary)]">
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

          <p data-hero-copy class="text-[var(--ink-muted)] text-base sm:text-lg font-normal max-w-xl leading-relaxed mb-7">
            {{ c.coverBody }}
          </p>

          <div data-hero-actions class="flex flex-wrap gap-3.5 items-center">
            <button
              ref="primaryCtaRef"
              type="button"
              class="btn-comic-primary text-sm sm:text-base py-3 px-6 min-h-[44px]"
              @click="emit('goToSection', 'works')"
            >
              <BookOpen class="w-4 h-4" aria-hidden="true" />
              <span>{{ c.ctaView }}</span>
              <ArrowDown class="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              ref="secondaryCtaRef"
              type="button"
              class="btn-comic-secondary text-sm sm:text-base py-3 px-6 min-h-[44px]"
              @click="emit('goToSection', 'contact')"
            >
              <MessageSquare class="w-4 h-4 text-[var(--brand-coral-text)]" aria-hidden="true" />
              <span>{{ c.ctaContact }}</span>
            </button>
          </div>
        </div>

        <div class="lg:col-span-5 flex justify-center lg:justify-end">
          <div
            ref="cardWrapRef"
            class="relative w-full max-w-[290px] sm:max-w-[340px]"
            style="perspective: 900px;"
          >
            <!-- Print Registration Crop Marks -->
            <span aria-hidden="true" class="hidden sm:block absolute -top-3.5 -left-3.5 font-mono text-xs font-bold text-[var(--ink-muted)]/60 select-none">+</span>
            <span aria-hidden="true" class="hidden sm:block absolute -bottom-3.5 -right-3.5 font-mono text-xs font-bold text-[var(--ink-muted)]/60 select-none">+</span>

            <div ref="cardStageRef" class="relative will-change-transform" style="transform-style: preserve-3d;">
              <figure
                data-hero-card
                class="specimen-plate relative overflow-hidden p-3.5 sm:p-4 will-change-transform"
                style="transform: rotate(1.5deg);"
              >
                <div
                  ref="sheenRef"
                  aria-hidden="true"
                  class="pointer-events-none absolute -inset-1/2 opacity-20"
                  style="background: radial-gradient(circle at center, var(--brand-sun) 0%, transparent 55%);"
                />

                <div class="relative w-full aspect-[4/4.4] rounded-[6px] overflow-hidden border-[1.5px] border-[var(--comic-border)] bg-[var(--surface-subtle)]">
                  <img
                    src="/avatar-github.jpg"
                    alt="Farid Eka Aprilian"
                    class="w-full h-full object-cover"
                    fetchpriority="high"
                  />
                </div>

                <figcaption class="pt-3 px-0.5 flex items-center justify-between gap-2 font-mono text-[11px] font-semibold text-[var(--ink-muted)]">
                  <span>{{ c.heroPlateCaption }}</span>
                  <span class="text-[var(--brand-coral-text)] font-bold">PT.01</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>
