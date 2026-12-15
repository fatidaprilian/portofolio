<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { ArrowDown, MessageSquare } from 'lucide-vue-next'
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
    const artboardEnter = root.querySelector('[data-hero-artboard-enter]')
    const artboardScroll = root.querySelector('[data-hero-artboard-scroll]')
    const splitLeft = root.querySelector('[data-hero-split="left"]')
    const splitRight = root.querySelector('[data-hero-split="right"]')

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    if (badge) tl.from(badge, { y: 8, duration: 0.3, clearProps: 'transform' })
    if (lines.length) {
      tl.from(lines, { yPercent: 105, duration: 0.55, stagger: 0.08, clearProps: 'transform' }, '-=0.2')
    }
    if (copyEl) tl.from(copyEl, { y: 10, duration: 0.4, clearProps: 'transform' }, '-=0.35')
    if (actionsEl) tl.from(actionsEl, { y: 8, duration: 0.35, clearProps: 'transform' }, '-=0.28')
    if (artboardEnter) {
      tl.from(artboardEnter, { y: 16, duration: 0.55, clearProps: 'transform' }, '-=0.45')
    }

    if (artboardScroll) {
      gsap.to(artboardScroll, {
        yPercent: -6,
        scale: 0.97,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      })
    }

    if (splitLeft) {
      gsap.to(splitLeft, {
        xPercent: -3,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      })
    }

    if (splitRight) {
      gsap.to(splitRight, {
        xPercent: 3,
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
    rxTo(-ny * 6.5)
    ryTo(nx * 6.5)
    if (sxTo && syTo) {
      sxTo(nx * 30)
      syTo(ny * 30)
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
    class="relative min-h-[calc(100dvh-64px)] flex items-center overflow-x-clip pt-8 pb-12 md:py-16"
    aria-labelledby="home-heading"
  >
    <div class="section-container w-full">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

        <div class="lg:col-span-7 flex flex-col items-start">
          <div
            data-hero-badge
            class="mb-6 inline-flex items-center px-3.5 py-1.5 rounded-full bg-[var(--surface-panel)] border border-[var(--border-hairline)] shadow-[var(--shadow-surface)]"
          >
            <span class="font-mono text-xs font-medium text-[var(--ink-muted)]">
              {{ c.availabilityStatus }}
            </span>
          </div>

          <h1 id="home-heading" class="display-hero mb-6">
            <span class="block overflow-hidden pb-1.5 -mb-1.5">
              <span data-hero-split="left" class="block will-change-transform">
                <span data-hero-line class="inline-block">
                  <span>{{ c.coverHeadline[0].replace(';', '') }}</span><span class="text-[var(--accent-primary-text)] inline-block font-black">;</span>
                </span>
              </span>
            </span>
            <span class="block overflow-hidden mt-2.5 pb-2 -mb-2">
              <span data-hero-split="right" class="block will-change-transform">
                <span data-hero-line class="inline-block fraunces-accent text-2xl sm:text-4xl md:text-[2.65rem] text-[var(--ink-muted)] leading-tight">
                  {{ c.coverHeadline[1] }}
                </span>
              </span>
            </span>
          </h1>

          <p data-hero-copy class="text-[var(--ink-muted)] text-base sm:text-lg font-normal max-w-[54ch] leading-relaxed mb-8">
            {{ c.coverBody }}
          </p>

          <div data-hero-actions class="flex flex-wrap gap-3.5 items-center">
            <button
              ref="primaryCtaRef"
              type="button"
              class="btn-studio-primary text-sm sm:text-base py-3 px-6 min-h-[44px]"
              @click="emit('goToSection', 'works')"
            >
              <span>{{ c.ctaView }}</span>
              <ArrowDown class="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              ref="secondaryCtaRef"
              type="button"
              class="btn-studio-secondary text-sm sm:text-base py-3 px-6 min-h-[44px]"
              @click="emit('goToSection', 'contact')"
            >
              <MessageSquare class="w-4 h-4 text-[var(--accent-primary-text)]" aria-hidden="true" />
              <span>{{ c.ctaContact }}</span>
            </button>
          </div>
        </div>

        <!-- Tactile Focal Portrait Plate -->
        <div class="lg:col-span-5 flex justify-center lg:justify-end">
          <div
            data-hero-artboard-enter
            class="w-full max-w-[320px] sm:max-w-[368px]"
          >
            <div data-hero-artboard-scroll class="will-change-transform">
              <div
                ref="cardWrapRef"
                class="relative w-full"
                style="perspective: 1100px;"
              >
                <div
                  ref="cardStageRef"
                  class="relative will-change-transform"
                  style="transform-style: preserve-3d;"
                >
                  <figure class="figma-frame studio-panel p-2.5 sm:p-3 relative overflow-visible">
                    <span class="figma-handle -top-[4px] -left-[4px]" aria-hidden="true" />
                    <span class="figma-handle -top-[4px] -right-[4px]" aria-hidden="true" />
                    <span class="figma-handle -bottom-[4px] -left-[4px]" aria-hidden="true" />
                    <span class="figma-handle -bottom-[4px] -right-[4px]" aria-hidden="true" />

                    <div class="relative w-full aspect-[4/4.45] rounded-[10px] overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-subtle)]">
                      <div
                        ref="sheenRef"
                        aria-hidden="true"
                        class="pointer-events-none absolute -inset-1/2 opacity-20 z-10"
                        style="background: radial-gradient(circle at center, var(--accent-select) 0%, transparent 55%);"
                      />
                      <img
                        src="/avatar-github.jpg"
                        alt="Farid Eka Aprilian"
                        class="w-full h-full object-cover"
                        fetchpriority="high"
                      />
                    </div>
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
