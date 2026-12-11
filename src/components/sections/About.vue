<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { Download } from 'lucide-vue-next'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

defineProps({
  c: { type: Object, required: true }
})

const sectionRef = ref(null)
let mm = null

onMounted(() => {
  if (!sectionRef.value) return

  mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const root = sectionRef.value
    if (!root) return

    const blocks = root.querySelectorAll('[data-about-reveal]')
    if (blocks.length) {
      gsap.from(blocks, {
        y: 18,
        opacity: 0,
        duration: 0.55,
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
          >
            <span>{{ c.ctaDownloadCv }}</span>
            <Download class="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div class="lg:col-span-5 flex flex-col gap-8 w-full mt-2 lg:mt-0">
        <div
          data-about-reveal
          class="rounded-[10px] bg-[var(--surface-panel)] border-[1.5px] border-[var(--comic-border)] border-l-[4px] border-l-[var(--brand-coral)] p-6 shadow-comic"
        >
          <blockquote class="font-editorial text-lg md:text-xl italic leading-relaxed text-[var(--ink-primary)]">
            {{ c.aboutPullQuote }}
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
