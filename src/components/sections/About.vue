<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { Download } from 'lucide-vue-next'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { spawnInkBurst } from '../../composables/useInkBurst'
import { useTactileSound } from '../../composables/useTactileSound'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps({
  c: { type: Object, required: true }
})

const sectionRef = ref(null)
const { playClick } = useTactileSound()
let mm = null

const quoteWords = computed(() => {
  const text = props.c.aboutPullQuote || ''
  return text.split(/\s+/).filter(Boolean)
})

const setupMotion = () => {
  if (mm) {
    mm.revert()
    mm = null
  }
  if (!sectionRef.value) return

  mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const root = sectionRef.value
    if (!root) return

    const words = root.querySelectorAll('[data-quote-word]')
    const quoteBox = root.querySelector('[data-about-quote]')
    const narrativeBlocks = root.querySelectorAll('[data-about-reveal]')

    if (words.length && quoteBox) {
      gsap.fromTo(
        words,
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: {
            trigger: quoteBox,
            start: 'top 82%',
            end: 'bottom 48%',
            scrub: 0.5
          }
        }
      )
    }

    if (narrativeBlocks.length) {
      gsap.from(narrativeBlocks, {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: root,
          start: 'top 78%',
          once: true
        }
      })
    }
  })
}

watch(
  () => props.c.aboutPullQuote,
  async () => {
    await nextTick()
    setupMotion()
  }
)

onMounted(() => {
  setupMotion()
})

onUnmounted(() => {
  if (mm) {
    mm.revert()
    mm = null
  }
})
</script>

<template>
  <section id="about" ref="sectionRef" class="section-container" aria-labelledby="about-heading">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

      <div data-about-reveal class="lg:col-span-7 flex flex-col gap-6">
        <div class="flex items-baseline gap-3">
          <span class="fraunces-accent text-2xl sm:text-3xl text-[var(--brand-coral-text)]" aria-hidden="true">02</span>
          <h2 id="about-heading" class="display-section">
            {{ c.aboutTitle }}
          </h2>
        </div>

        <div class="flex flex-col gap-5 text-[var(--ink-muted)] text-base sm:text-lg leading-relaxed">
          <p>{{ c.aboutBodyP1 }}</p>
          <p>{{ c.aboutBodyP2 }}</p>
        </div>

        <div class="pt-2">
          <a
            href="/CV_FaridEkaAprilian_ITDeveloper.pdf"
            download="CV_FaridEkaAprilian_ITDeveloper.pdf"
            class="btn-comic-primary inline-flex min-h-[44px]"
            :data-cursor="c.cursorOpenLink"
            @click="spawnInkBurst($event); playClick()"
          >
            <span>{{ c.ctaDownloadCv }}</span>
            <Download class="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div class="lg:col-span-5 flex flex-col gap-8 w-full mt-2 lg:mt-0">
        <div
          data-about-quote
          class="speech-bubble bg-[var(--surface-panel)] border-[1.5px] border-[var(--comic-border)] p-6 shadow-comic"
        >
          <blockquote class="font-editorial text-lg md:text-xl italic leading-relaxed text-[var(--ink-primary)]">
            <span
              v-for="(word, idx) in quoteWords"
              :key="`${idx}-${word}`"
              data-quote-word
              class="inline-block mr-[0.28em]"
            >{{ word }}</span>
          </blockquote>
          <p class="mt-3 flex items-center justify-end font-mono text-xs text-[var(--brand-coral-text)] font-bold">
            — Farid Eka Aprilian
          </p>
        </div>

        <div data-about-reveal class="flex flex-col gap-3">
          <h3 class="font-mono text-xs font-bold text-[var(--ink-muted)]">
            {{ c.highlightsTitle }}
          </h3>
          <dl class="border-y border-[var(--comic-border)] divide-y divide-[var(--comic-border)]/20">
            <div
              v-for="item in c.highlights"
              :key="item.label"
              class="py-3.5 px-2 -mx-2 rounded-lg hover:bg-[var(--surface-subtle)]/70 transition-colors flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
            >
              <dt class="font-mono text-xs font-bold text-[var(--ink-muted)] shrink-0">
                {{ item.label }}
              </dt>
              <dd class="text-xs sm:text-sm font-semibold text-[var(--ink-primary)] sm:text-right">
                {{ item.value }}
              </dd>
            </div>
          </dl>
        </div>
      </div>

    </div>
  </section>
</template>
