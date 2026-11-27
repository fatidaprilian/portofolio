<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { Bot, Server, LayoutGrid, Activity, ArrowUpRight } from 'lucide-vue-next'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { spawnInkBurst } from '../../composables/useInkBurst'
import { useTactileSound } from '../../composables/useTactileSound'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps({
  c: { type: Object, required: true },
  profile: { type: Object, required: true }
})

const emit = defineEmits(['openProjectByTitle'])
const sectionRef = ref(null)
const { playClick } = useTactileSound()
let mm = null

const iconMap = {
  'ai-agentic': Bot,
  'backend-distributed': Server,
  'frontend-craft': LayoutGrid,
  'systems-kernel': Activity
}

const badgeStyleMap = {
  'ai-agentic': { bg: 'var(--brand-coral)', fg: 'var(--ink-on-coral)' },
  'backend-distributed': { bg: 'var(--brand-mint)', fg: 'var(--ink-on-mint)' },
  'frontend-craft': { bg: 'var(--brand-sun)', fg: 'var(--ink-on-sun)' },
  'systems-kernel': { bg: 'var(--brand-sky)', fg: 'var(--ink-on-mint)' }
}

const techMap = {
  'ai-agentic': ['TypeScript', 'Prompt Protocols', 'Multi-Host Plugins', 'Token Optimization', 'AI Guardrails', 'AST Tooling'],
  'backend-distributed': ['NestJS', 'Laravel', 'FastAPI', 'PostgreSQL', 'Prisma ORM', 'Docker', 'Redis', 'Webhooks'],
  'frontend-craft': ['Vue 3 (Composition API)', 'Next.js', 'React', 'Tailwind CSS', 'GSAP', 'Lenis Scroll', 'TypeScript'],
  'systems-kernel': ['Go (Golang)', 'OpenWrt', 'Linux tc subsystem', 'SQM QoS', 'Embedded Linux', 'Networking']
}

const capabilities = computed(() => {
  const items = props.c.skillsItems || []
  return items.map((item) => {
    const palette = badgeStyleMap[item.id] || { bg: 'var(--brand-mint)', fg: 'var(--ink-on-mint)' }
    return {
      ...item,
      icon: iconMap[item.id] || Bot,
      badgeBg: palette.bg,
      badgeFg: palette.fg,
      technologies: techMap[item.id] || []
    }
  })
})

const openProofProject = (title, event) => {
  if (!title) return
  spawnInkBurst(event)
  playClick()
  emit('openProjectByTitle', title)
}

onMounted(() => {
  if (!sectionRef.value) return
  mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const rows = sectionRef.value.querySelectorAll('[data-skill-row]')
    rows.forEach((row) => {
      const divider = row.querySelector('[data-skill-divider]')
      const body = row.querySelector('[data-skill-body]')

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: row,
          start: 'top 84%',
          once: true
        }
      })

      if (divider) {
        tl.fromTo(divider, { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: 'power2.out' })
      }
      if (body) {
        tl.from(
          body,
          { y: 18, opacity: 0, duration: 0.45, ease: 'power2.out', clearProps: 'transform' },
          '-=0.25'
        )
      }
    })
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
  <section id="skills" ref="sectionRef" class="section-container" aria-labelledby="skills-heading">
    <div class="mb-10 flex flex-col md:flex-row md:items-end justify-between pb-4">
      <div class="flex items-baseline gap-3">
        <span class="fraunces-accent text-2xl sm:text-3xl text-[var(--brand-coral-text)]" aria-hidden="true">04</span>
        <h2 id="skills-heading" class="display-section">{{ c.skillsTitle }}</h2>
      </div>
    </div>

    <div class="border-b border-[var(--comic-border)]/25">
      <div
        v-for="(item, index) in capabilities"
        :key="item.id"
        data-skill-row
        class="group"
      >
        <div data-skill-divider class="skill-divider transition-colors group-hover:bg-[var(--brand-coral)]" aria-hidden="true" />
        <div
          data-skill-body
          class="py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
        >
          <div class="lg:col-span-5 flex items-start gap-4">
            <span class="fraunces-accent text-lg font-bold text-[var(--brand-coral-text)] pt-0.5 shrink-0">
              0{{ index + 1 }}
            </span>
            <div class="w-10 h-10 rounded-xl bg-[var(--surface-panel)] border border-[var(--comic-border)] flex items-center justify-center text-[var(--brand-coral)] shrink-0 shadow-[1.5px_1.5px_0px_var(--shadow-ink)]">
              <component :is="item.icon" class="w-5 h-5" aria-hidden="true" />
            </div>
            <div class="min-w-0">
              <p class="font-mono text-xs font-bold text-[var(--ink-muted)] mb-1">
                {{ item.category }}
              </p>
              <h3 class="text-xl sm:text-2xl font-black tracking-tight text-[var(--ink-primary)] mb-2">
                {{ item.title }}
              </h3>
              <span
                class="inline-block font-mono text-[10px] font-bold px-2 py-0.5 rounded border border-[var(--comic-border)] shadow-[1px_1px_0px_var(--shadow-ink)]"
                :style="{ backgroundColor: item.badgeBg, color: item.badgeFg }"
              >
                {{ item.badge }}
              </span>
            </div>
          </div>

          <div class="lg:col-span-7 flex flex-col gap-4">
            <p class="text-[var(--ink-muted)] text-sm sm:text-base leading-relaxed">
              {{ item.description }}
            </p>
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="tech in item.technologies"
                  :key="tech"
                  class="comic-tag text-[10px] sm:text-[11px]"
                >
                  {{ tech }}
                </span>
              </div>

              <button
                v-if="item.proofProjectTitle"
                type="button"
                class="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-lg border border-[var(--comic-border)] bg-[var(--surface-panel)] hover:bg-[var(--brand-sun)] hover:text-[var(--ink-on-sun)] text-[var(--ink-primary)] font-mono text-xs font-bold shadow-[1px_1px_0px_var(--shadow-ink)] transition-colors shrink-0"
                :data-cursor="c.cursorCaseStudy"
                @click="openProofProject(item.proofProjectTitle, $event)"
              >
                <span>{{ c.skillsProofCta }} {{ item.proofProjectTitle }}</span>
                <ArrowUpRight class="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
