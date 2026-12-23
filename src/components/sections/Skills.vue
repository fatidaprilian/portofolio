<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps({
  c: { type: Object, required: true }
})

const emit = defineEmits(['openProjectById'])
const sectionRef = ref(null)
let mm = null

const techMap = {
  'frontend-craft': ['Next.js', 'Vue 3', 'React', 'TypeScript', 'Tailwind CSS', 'GSAP'],
  'backend-distributed': ['NestJS', 'Laravel', 'FastAPI', 'PostgreSQL', 'Prisma', 'Redis', 'Webhooks'],
  'systems-kernel': ['Go', 'OpenWrt', 'Linux tc', 'SQM QoS', 'Embedded Linux'],
  'ai-agentic': ['TypeScript', 'Multi-Host Plugins', 'Prompt Protocols', 'AST Tooling', 'Engineering Rulesets']
}

const runtimeStrip = ['TypeScript', 'JavaScript', 'Go', 'Python', 'PHP', 'SQL', 'PostgreSQL', 'Docker', 'Linux']

const layers = computed(() =>
  (props.c.skillsItems || []).map((item) => ({
    ...item,
    technologies: techMap[item.id] || []
  }))
)

const openProofProject = (id) => {
  if (!id) return
  emit('openProjectById', id)
}

onMounted(() => {
  if (!sectionRef.value) return
  mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const rows = sectionRef.value.querySelectorAll('[data-skill-row]')
    if (!rows.length) return
    gsap.from(rows, {
      y: 14,
      duration: 0.4,
      stagger: 0.07,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top 84%',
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
    <div class="mb-7 sm:mb-10">
      <h2 id="skills-heading" class="display-section">{{ c.skillsTitle }}</h2>
    </div>

    <!-- Desktop Spec Header -->
    <div
      aria-hidden="true"
      class="hidden md:grid md:grid-cols-12 gap-6 pb-3 font-mono text-xs font-semibold text-[var(--ink-muted)] border-b border-[var(--border-strong)]"
    >
      <div class="md:col-span-4">{{ c.skillsColLayer }}</div>
      <div class="md:col-span-5">{{ c.skillsColStack }}</div>
      <div class="md:col-span-3 text-right">{{ c.skillsColProof }}</div>
    </div>

    <ol class="flex flex-col gap-3 md:block md:border-y md:border-t-0 md:border-[var(--border-hairline)] md:divide-y md:divide-[var(--border-hairline)]">
      <li
        v-for="(item, idx) in layers"
        :key="item.id"
        data-skill-row
        class="group relative studio-panel p-4 md:bg-transparent md:border-0 md:shadow-none md:rounded-none md:py-6 md:px-3 md:-mx-3 md:grid md:grid-cols-12 gap-3 md:gap-6 items-start md:items-center hover:bg-[var(--surface-subtle)]/55 transition-colors flex flex-col"
      >
        <span
          aria-hidden="true"
          class="hidden md:block absolute left-0 top-3 bottom-3 w-[2px] rounded-full bg-[var(--accent-primary)] origin-top scale-y-0 group-hover:scale-y-100 group-focus-within:scale-y-100 transition-transform duration-200"
        />

        <div class="md:col-span-4 min-w-0 w-full">
          <span class="md:hidden block font-mono text-[11px] font-semibold text-[var(--ink-muted)] tabular-nums mb-1">
            {{ String(idx + 1).padStart(2, '0') }}
          </span>
          <h3 class="text-lg sm:text-xl font-extrabold tracking-tight text-[var(--ink-primary)]">
            {{ item.title }}
          </h3>
          <p class="text-xs sm:text-sm text-[var(--ink-muted)] mt-0.5 leading-relaxed">
            {{ item.focus }}
          </p>
        </div>

        <div class="md:col-span-5 w-full">
          <p class="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs sm:text-[13px] font-medium text-[var(--ink-primary)]">
            <template v-for="(tech, techIdx) in item.technologies" :key="tech">
              <span>{{ tech }}</span>
              <span v-if="techIdx < item.technologies.length - 1" class="text-[var(--ink-subtle)]" aria-hidden="true">·</span>
            </template>
          </p>
        </div>

        <div class="md:col-span-3 md:text-right w-full pt-1 md:pt-0">
          <button
            v-if="item.proofProjectId"
            type="button"
            class="w-full md:w-auto min-h-[44px] md:min-h-[38px] inline-flex items-center justify-between md:justify-center gap-2 px-3.5 py-2 md:py-1.5 rounded-xl md:rounded-full border border-[var(--border-hairline)] bg-[var(--surface-subtle)] md:bg-[var(--surface-panel)] hover:bg-[var(--ink-primary)] hover:text-[var(--ink-inverse)] hover:border-transparent text-[var(--ink-primary)] font-mono text-xs font-semibold transition-colors"
            :aria-label="`${c.skillsProofAria} ${item.proofProjectTitle}`"
            @click="openProofProject(item.proofProjectId)"
          >
            <span class="inline-flex items-center gap-1.5 min-w-0">
              <span class="md:hidden text-[var(--ink-muted)] font-normal shrink-0">{{ c.skillsColProof }}:</span>
              <span class="truncate">{{ item.proofProjectTitle }}</span>
            </span>
            <ArrowUpRight class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </li>
    </ol>

    <div class="mt-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6 font-mono text-xs">
      <span class="text-[var(--ink-muted)] font-semibold shrink-0">{{ c.skillsRuntimeLabel }}</span>
      <span class="text-[var(--ink-primary)] font-medium sm:text-right leading-relaxed">{{ runtimeStrip.join(' · ') }}</span>
    </div>
  </section>
</template>
