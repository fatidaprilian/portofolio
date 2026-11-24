<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { ArrowDown, BookOpen, MessageSquare } from 'lucide-vue-next'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

defineProps({
  c: { type: Object, required: true }
})

const emit = defineEmits(['goToSection'])
const sectionRef = ref(null)
let mm = null

onMounted(() => {
  if (!sectionRef.value) return
  mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const root = sectionRef.value
    if (!root) return

    const lines = root.querySelectorAll('[data-hero-line]')
    const bubble = root.querySelector('[data-hero-bubble]')
    const copyEl = root.querySelector('[data-hero-copy]')
    const actionsEl = root.querySelector('[data-hero-actions]')
    const cardEl = root.querySelector('[data-hero-card]')
    const contentEl = root.querySelector('[data-hero-content]')

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    if (bubble) tl.from(bubble, { y: 14, opacity: 0, duration: 0.45 })
    if (lines.length) {
      tl.from(lines, { yPercent: 110, duration: 0.7, stagger: 0.09 }, '-=0.25')
    }
    if (copyEl) tl.from(copyEl, { y: 16, opacity: 0, duration: 0.5 }, '-=0.45')
    if (actionsEl) tl.from(actionsEl, { y: 12, opacity: 0, duration: 0.45 }, '-=0.35')
    if (cardEl) tl.from(cardEl, { y: 20, opacity: 0, rotation: 3, duration: 0.7 }, '-=0.55')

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
})

onUnmounted(() => {
  if (mm) {
    mm.revert()
    mm = null
  }
})
</script>

<template>
  <section
    id="home"
    ref="sectionRef"
    class="relative min-h-[calc(100dvh-64px)] flex items-center overflow-x-clip pt-10 pb-14 md:py-16"
    aria-labelledby="home-heading"
  >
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
                <span>{{ c.coverHeadline[0].replace(';', '') }}</span><span class="text-[var(--brand-coral-text)] inline-block font-black">;</span>
              </span>
            </span>
            <span class="block overflow-hidden mt-1.5">
              <span data-hero-line class="inline-block text-xl sm:text-2xl md:text-3xl font-bold text-[var(--brand-mint-text)] tracking-tight font-sans">
                {{ c.coverHeadline[1] }}
              </span>
            </span>
          </h1>

          <p data-hero-copy class="text-[var(--ink-muted)] text-base sm:text-lg font-normal max-w-xl leading-relaxed mb-8">
            {{ c.coverBody }}
          </p>

          <div data-hero-actions class="flex flex-wrap gap-4 items-center">
            <button
              type="button"
              class="btn-comic-primary text-sm sm:text-base py-3 px-6 min-h-[44px]"
              @click="emit('goToSection', 'works')"
            >
              <BookOpen class="w-4 h-4" aria-hidden="true" />
              <span>{{ c.ctaView }}</span>
              <ArrowDown class="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              class="btn-comic-secondary text-sm sm:text-base py-3 px-6 min-h-[44px]"
              @click="emit('goToSection', 'contact')"
            >
              <MessageSquare class="w-4 h-4 text-[var(--brand-coral)]" aria-hidden="true" />
              <span>{{ c.ctaContact }}</span>
            </button>
          </div>
        </div>

        <div class="lg:col-span-5 flex justify-center lg:justify-end">
          <div class="relative w-full max-w-[320px] sm:max-w-[350px]">
            <div
              data-hero-card
              class="comic-panel p-4 bg-[var(--surface-panel)] border-[1.5px] border-[var(--comic-border)] shadow-comic-lg rounded-2xl will-change-transform"
              style="transform: rotate(1.5deg);"
            >
              <div class="w-full aspect-[4/4.5] rounded-xl overflow-hidden border-[1.5px] border-[var(--comic-border)] bg-[var(--surface-subtle)] mb-3">
                <img
                  src="/avatar-github.jpg"
                  alt="Farid Eka Aprilian"
                  class="w-full h-full object-cover"
                  fetchpriority="high"
                />
              </div>

              <div class="px-1 pt-1 flex items-center justify-between gap-3">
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
          </div>
        </div>

      </div>
    </div>
  </section>
</template>
