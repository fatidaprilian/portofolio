<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { ArrowDown } from 'lucide-vue-next'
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
    const artboardEnter = root.querySelector('[data-hero-artboard-enter]')

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    if (badge) tl.from(badge, { y: 8, duration: 0.28, clearProps: 'transform' })
    if (lines.length) {
      tl.from(lines, { yPercent: 105, duration: 0.48, stagger: 0.06, clearProps: 'transform' }, '-=0.18')
    }
    if (copyEl) tl.from(copyEl, { y: 8, duration: 0.34, clearProps: 'transform' }, '-=0.3')
    if (actionsEl) tl.from(actionsEl, { y: 8, duration: 0.3, clearProps: 'transform' }, '-=0.25')
    if (artboardEnter) {
      tl.from(artboardEnter, { y: 12, duration: 0.45, clearProps: 'transform' }, '-=0.38')
    }
  })

  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    const root = sectionRef.value
    if (!root) return

    const artboardScroll = root.querySelector('[data-hero-artboard-scroll]')
    if (artboardScroll) {
      gsap.to(artboardScroll, {
        yPercent: -5,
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

  const rxTo = gsap.quickTo(stage, 'rotationX', { duration: 0.35, ease: 'power3.out' })
  const ryTo = gsap.quickTo(stage, 'rotationY', { duration: 0.35, ease: 'power3.out' })

  const onMove = (e) => {
    const rect = wrap.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    rxTo(-ny * 4.5)
    ryTo(nx * 4.5)
  }

  const onLeave = () => {
    rxTo(0)
    ryTo(0)
  }

  wrap.addEventListener('pointermove', onMove)
  wrap.addEventListener('pointerleave', onLeave)
  wrap.addEventListener('pointercancel', onLeave)

  cleanups.push(() => {
    wrap.removeEventListener('pointermove', onMove)
    wrap.removeEventListener('pointerleave', onLeave)
    wrap.removeEventListener('pointercancel', onLeave)
    gsap.set(stage, { clearProps: 'transform' })
  })
}

onMounted(() => {
  playEntrance()
  bindHeroCardTilt()
  if (primaryCtaRef.value) {
    cleanups.push(bindMagnetic(primaryCtaRef.value, { strength: 0.2, maxOffset: 6 }))
  }
  if (secondaryCtaRef.value) {
    cleanups.push(bindMagnetic(secondaryCtaRef.value, { strength: 0.2, maxOffset: 6 }))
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
    class="relative lg:min-h-[calc(100dvh-65px)] flex items-center overflow-x-clip border-b border-[var(--border-hairline)]"
    aria-labelledby="home-heading"
  >
    <div class="section-container w-full !pt-6 !pb-10 sm:!pt-10 sm:!pb-14 lg:!py-16">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

        <div class="lg:col-span-7 flex flex-col items-start">
          <!-- Mobile Compact Identity Strip -->
          <div class="flex lg:hidden items-center gap-3.5 mb-6 w-full">
            <div class="w-14 h-14 shrink-0 rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-subtle)]">
              <img
                src="/avatar-github.jpg"
                alt="Farid Eka Aprilian"
                class="w-full h-full object-cover"
                fetchpriority="high"
              />
            </div>
            <div class="min-w-0 flex-1 inline-flex items-center px-3 py-2 rounded-xl bg-[var(--surface-panel)] border border-[var(--border-hairline)]">
              <span class="font-mono text-[11px] leading-snug font-medium text-[var(--ink-muted)]">
                {{ c.availabilityStatus }}
              </span>
            </div>
          </div>

          <!-- Desktop Availability Status -->
          <div
            data-hero-badge
            class="hidden lg:inline-flex mb-7 items-center gap-2 px-3 py-1 rounded-full bg-[var(--surface-panel)] border border-[var(--border-hairline)]"
          >
            <span class="w-1.5 h-1.5 rounded-full bg-[var(--accent-verify)] shrink-0" aria-hidden="true" />
            <span class="font-mono text-xs font-medium text-[var(--ink-muted)]">
              {{ c.availabilityStatus }}
            </span>
          </div>

          <h1 id="home-heading" class="display-hero mb-5 sm:mb-6">
            <span class="block overflow-hidden pb-1 -mb-1">
              <span data-hero-line class="inline-block">
                {{ c.coverHeadline[0] }}
              </span>
            </span>
            <span class="block overflow-hidden mt-2 sm:mt-3 pb-2 -mb-2">
              <span data-hero-line class="inline-block fraunces-accent text-xl sm:text-3xl md:text-[2.45rem] text-[var(--ink-muted)] leading-tight">
                {{ c.coverHeadline[1] }}
              </span>
            </span>
          </h1>

          <p data-hero-copy class="text-[var(--ink-muted)] text-base sm:text-lg font-normal max-w-[52ch] leading-relaxed mb-7 sm:mb-9">
            {{ c.coverBody }}
          </p>

          <div data-hero-actions class="flex flex-col min-[420px]:flex-row flex-wrap gap-3 items-stretch min-[420px]:items-center w-full sm:w-auto">
            <button
              ref="primaryCtaRef"
              type="button"
              class="btn-studio-primary justify-center flex-1 sm:flex-none text-sm sm:text-[15px] py-3 px-6 min-h-[44px]"
              @click="emit('goToSection', 'works')"
            >
              <span>{{ c.ctaView }}</span>
              <ArrowDown class="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              ref="secondaryCtaRef"
              type="button"
              class="btn-studio-secondary justify-center flex-1 sm:flex-none text-sm sm:text-[15px] py-3 px-6 min-h-[44px]"
              @click="emit('goToSection', 'contact')"
            >
              <span>{{ c.ctaContact }}</span>
            </button>
          </div>
        </div>

        <!-- Editorial Portrait Plate -->
        <div class="hidden lg:flex lg:col-span-5 justify-end">
          <div
            data-hero-artboard-enter
            class="w-full max-w-[356px]"
          >
            <div data-hero-artboard-scroll>
              <div
                ref="cardWrapRef"
                class="relative w-full"
                style="perspective: 1100px;"
              >
                <div
                  ref="cardStageRef"
                  class="relative"
                  style="transform-style: preserve-3d;"
                >
                  <figure class="studio-panel p-2.5 overflow-hidden">
                    <div class="w-full aspect-[4/4.35] rounded-[10px] overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-subtle)]">
                      <img
                        src="/avatar-github.jpg"
                        alt="Farid Eka Aprilian"
                        class="w-full h-full object-cover"
                        fetchpriority="high"
                      />
                    </div>
                    <figcaption class="px-1.5 pt-2.5 pb-0.5 flex items-baseline justify-between gap-3 font-mono text-[11px] text-[var(--ink-muted)]">
                      <span class="font-medium text-[var(--ink-primary)] truncate">Farid Eka Aprilian</span>
                      <span class="shrink-0 tabular-nums">{{ c.heroCaptionLocation }}</span>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>
