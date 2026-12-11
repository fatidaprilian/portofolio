<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps({
  c: { type: Object, required: true }
})

const emit = defineEmits(['openProjectByTitle'])
const sectionRef = ref(null)
let mm = null

const techMap = {
  'frontend-craft': ['Next.js', 'Vue 3', 'React', 'TypeScript', 'Tailwind CSS', 'GSAP'],
  'backend-distributed': ['NestJS', 'Laravel', 'FastAPI', 'PostgreSQL', 'Prisma', 'Redis', 'Webhooks'],
  'systems-kernel': ['Go', 'OpenWrt', 'Linux tc', 'SQM QoS', 'Embedded Linux'],
  'ai-agentic': ['TypeScript', 'Multi-Host Plugins', 'Prompt Protocols', 'AST Tooling', 'AI Guardrails']
}

const runtimeStrip = ['TypeScript', 'JavaScript', 'Go', 'Python', 'PHP', 'SQL', 'PostgreSQL', 'Docker', 'Linux']

const layers = computed(() =>
  (props.c.skillsItems || []).map((item) => ({
    ...item,
    technologies: techMap[item.id] || []
  }))
)

const openProofProject = (title) => {
  if (!title) return
  emit('openProjectByTitle', title)
}

onMounted(() => {
  if (!sectionRef.value) return
  mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const rows = sectionRef.value.querySelectorAll('[data-skill-row]')
    if (!rows.length) return
    gsap.from(rows, {
      y: 16,
      opacity: 0,
      duration: 0.45,
      stagger: 0.08,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top 80%',
        once: true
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
    <div class="mb-10 flex items-baseline gap-3">
      <span class="fraunces-accent text-2xl sm:text-3xl text-[var(--brand-coral-text)]" aria-hidden="true">04</span>
      <h2 id="skills-heading" class="display-section">{{ c.skillsTitle }}</h2>
    </div>

    <!-- Desktop Spec Header -->
    <div
      aria-hidden="true"
      class="hidden md:grid md:grid-cols-12 gap-6 pb-3 font-mono text-xs font-bold text-[var(--ink-muted)] border-b-[1.5px] border-[var(--comic-border)]"
    >
      <div class="md:col-span-4">{{ c.skillsColLayer }}</div>
      <div class="md:col-span-5">{{ c.skillsColStack }}</div>
      <div class="md:col-span-3 text-right">{{ c.skillsColProof }}</div>
    </div>

    <ol class="border-y-[1.5px] md:border-t-0 border-[var(--comic-border)] divide-y divide-[var(--comic-border)]/25">
      <li
        v-for="item in layers"
        :key="item.id"
        data-skill-row
        class="py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start md:items-center hover:bg-[var(--surface-subtle)]/55 transition-colors px-2 -mx-2 rounded-md"
      >
        <div class="md:col-span-4 flex items-baseline gap-3 min-w-0">
          <span class="fraunces-accent text-base font-bold text-[var(--brand-coral-text)] w-8 shrink-0">
            {{ item.code }}
          </span>
          <div class="min-w-0">
            <h3 class="text-lg sm:text-xl font-black tracking-tight text-[var(--ink-primary)]">
              {{ item.title }}
            </h3>
            <p class="text-xs text-[var(--ink-muted)] mt-0.5 leading-relaxed">
              {{ item.focus }}
            </p>
          </div>
        </div>

        <div class="md:col-span-5 pl-11 md:pl-0">
          <p class="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs sm:text-[13px] font-semibold text-[var(--ink-primary)]">
            <template v-for="(tech, idx) in item.technologies" :key="tech">
              <span>{{ tech }}</span>
              <span v-if="idx < item.technologies.length - 1" class="text-[var(--ink-muted)]" aria-hidden="true">·</span>
            </template>
          </p>
        </div>

        <div class="md:col-span-3 pl-11 md:pl-0 md:text-right">
          <button
            v-if="item.proofProjectTitle"
            type="button"
            class="min-h-[44px] md:min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--comic-border)] bg-[var(--surface-panel)] hover:bg-[var(--brand-sun)] hover:text-[var(--ink-on-sun)] text-[var(--ink-primary)] font-mono text-xs font-bold shadow-[1px_1px_0px_var(--shadow-ink)] transition-colors"
            :aria-label="`${c.skillsProofAria} ${item.proofProjectTitle}`"
            @click="openProofProject(item.proofProjectTitle)"
          >
            <span>{{ item.proofProjectTitle }}</span>
            <ArrowUpRight class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </li>
    </ol>

    <div class="mt-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6 font-mono text-xs">
      <span class="text-[var(--ink-muted)] font-bold shrink-0">{{ c.skillsRuntimeLabel }}</span>
      <span class="text-[var(--ink-primary)] font-semibold sm:text-right">{{ runtimeStrip.join(' · ') }}</span>
    </div>
  </section>
</template>
