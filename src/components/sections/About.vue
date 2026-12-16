<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { Download } from 'lucide-vue-next'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps({
  c: { type: Object, required: true }
})

const sectionRef = ref(null)
const proseRef = ref(null)
let mm = null

const p1Words = computed(() => (props.c.aboutBodyP1 || '').split(/\s+/).filter(Boolean))
const p2Words = computed(() => (props.c.aboutBodyP2 || '').split(/\s+/).filter(Boolean))

const setupMotion = () => {
  if (mm) {
    mm.revert()
    mm = null
  }
  if (!sectionRef.value) return

  mm = gsap.matchMedia()
  mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
    const root = sectionRef.value
    if (!root) return

    const words = root.querySelectorAll('[data-about-word]')
    if (words.length && proseRef.value) {
      gsap.fromTo(
        words,
        { opacity: 0.35 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: proseRef.value,
            start: 'top 86%',
            end: 'bottom 62%',
            scrub: 0.4
          }
        }
      )
    }
  })

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const root = sectionRef.value
    if (!root) return

    const lines = root.querySelectorAll('[data-about-line]')
    if (lines.length) {
      gsap.fromTo(
        lines,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 76%',
            once: true
          }
        }
      )
    }
  })
}

watch(
  () => [props.c.aboutBodyP1, props.c.aboutBodyP2],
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
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-start">

      <div class="lg:col-span-7 flex flex-col gap-6 sm:gap-7">
        <h2 id="about-heading" class="display-section">
          {{ c.aboutTitle }}
        </h2>

        <div
          ref="proseRef"
          class="flex flex-col gap-5 text-[var(--ink-primary)] text-base sm:text-xl font-medium leading-relaxed max-w-[58ch]"
        >
          <p>
            <span
              v-for="(word, idx) in p1Words"
              :key="`p1-${idx}-${word}`"
              data-about-word
              class="inline-block mr-[0.26em] md:will-change-[opacity]"
            >{{ word }}</span>
          </p>
          <p class="text-[var(--ink-muted)] font-normal text-base sm:text-lg">
            <span
              v-for="(word, idx) in p2Words"
              :key="`p2-${idx}-${word}`"
              data-about-word
              class="inline-block mr-[0.26em] md:will-change-[opacity]"
            >{{ word }}</span>
          </p>
        </div>

        <div class="pt-1">
          <a
            href="/CV_FaridEkaAprilian_ITDeveloper.pdf"
            download="CV_FaridEkaAprilian_ITDeveloper.pdf"
            class="btn-studio-primary w-full sm:w-auto justify-center min-h-[44px]"
          >
            <span>{{ c.ctaDownloadCv }}</span>
            <Download class="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div class="lg:col-span-5 flex flex-col gap-3 sm:gap-4 w-full mt-1 lg:mt-4 studio-panel p-4 sm:p-5 lg:p-0 lg:bg-transparent lg:border-0 lg:shadow-none lg:rounded-none">
        <h3 class="font-mono text-xs font-semibold text-[var(--ink-muted)]">
          {{ c.highlightsTitle }}
        </h3>
        <dl class="divide-y divide-[var(--border-hairline)] border-t lg:border-y border-[var(--border-hairline)]">
          <div
            v-for="item in c.highlights"
            :key="item.label"
            class="relative py-3.5 sm:py-4 px-0 mx-0 lg:px-2 lg:-mx-2 rounded-lg hover:bg-[var(--surface-subtle)]/60 transition-colors flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
          >
            <dt class="font-mono text-xs font-medium text-[var(--ink-muted)] shrink-0">
              {{ item.label }}
            </dt>
            <dd class="text-xs sm:text-sm font-semibold text-[var(--ink-primary)] sm:text-right">
              {{ item.value }}
            </dd>
            <span
              data-about-line
              aria-hidden="true"
              class="absolute bottom-0 left-0 right-0 lg:left-2 lg:right-2 h-px bg-[var(--border-strong)]/40 origin-left pointer-events-none"
            />
          </div>
        </dl>
      </div>

    </div>
  </section>
</template>
