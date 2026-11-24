<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { ArrowUpRight, List, LayoutGrid, Github } from 'lucide-vue-next'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useScrollMotion } from '../../composables/useScrollMotion'

gsap.registerPlugin(ScrollTrigger)

defineProps({
  c: { type: Object, required: true },
  projects: { type: Array, required: true }
})

const emit = defineEmits(['selectProject'])

const { prefersReducedMotion, refreshScrollTriggers } = useScrollMotion()
const sectionRef = ref(null)
const viewMode = ref('grid')

// Floating preview state for List view
const listRef = ref(null)
const revealRef = ref(null)
const hoveredProjectIndex = ref(null)

let xTo = null
let yTo = null
let mm = null

const initQuickTo = () => {
  if (prefersReducedMotion.value) return
  if (revealRef.value && typeof window !== 'undefined') {
    gsap.set(revealRef.value, { xPercent: -50, yPercent: -50 })
    xTo = gsap.quickTo(revealRef.value, 'x', { duration: 0.25, ease: 'power2.out' })
    yTo = gsap.quickTo(revealRef.value, 'y', { duration: 0.25, ease: 'power2.out' })
  }
}

const onProjectEnter = (e, index) => {
  if (prefersReducedMotion.value) return
  hoveredProjectIndex.value = index
  if (!xTo || !yTo) initQuickTo()
  if (revealRef.value && e) {
    gsap.set(revealRef.value, { x: e.clientX, y: e.clientY })
  }
}

const handleMouseMove = (e) => {
  if (prefersReducedMotion.value) return
  if (!xTo || !yTo) initQuickTo()
  if (xTo && yTo && hoveredProjectIndex.value !== null) {
    xTo(e.clientX)
    yTo(e.clientY)
  }
}

const onProjectLeave = () => {
  hoveredProjectIndex.value = null
}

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

    const cards = root.querySelectorAll('[data-work-card]')
    if (cards.length) {
      gsap.set(cards, { y: 28, opacity: 0 })
      ScrollTrigger.batch(cards, {
        start: 'top 86%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform'
          })
        }
      })
    }

    const images = root.querySelectorAll('[data-work-img]')
    images.forEach((img) => {
      gsap.fromTo(
        img,
        { scale: 1.12, yPercent: -6 },
        {
          scale: 1.12,
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: img.closest('[data-work-frame]') || img,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      )
    })
  })
}

watch(viewMode, async () => {
  hoveredProjectIndex.value = null
  await nextTick()
  if (viewMode.value === 'list') initQuickTo()
  setupMotion()
  refreshScrollTriggers()
})

onMounted(() => {
  initQuickTo()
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
  <section id="works" ref="sectionRef" class="section-container" aria-labelledby="works-heading">
    <div class="mb-10 flex flex-col md:flex-row md:items-end justify-between border-b border-[var(--comic-border)]/25 pb-6 gap-6">
      <div>
        <h2 id="works-heading" class="display-section">{{ c.worksTitle }}</h2>
      </div>

      <div class="flex items-center bg-[var(--surface-panel)] border border-[var(--comic-border)] rounded-xl p-1 shadow-[1px_1px_0px_var(--shadow-ink)] self-start md:self-auto gap-1">
        <button
          type="button"
          :class="[
            'flex items-center gap-2 px-3 py-1.5 min-h-[38px] rounded-lg text-xs font-bold transition-colors',
            viewMode === 'grid'
              ? 'bg-[var(--brand-coral)] text-[var(--ink-on-coral)] border border-[var(--comic-border)] shadow-[1px_1px_0px_var(--shadow-ink)]'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
          ]"
          @click="viewMode = 'grid'"
          :aria-pressed="viewMode === 'grid'"
          :aria-label="c.viewModeGrid"
        >
          <LayoutGrid class="w-3.5 h-3.5" aria-hidden="true" />
          <span>{{ c.viewModeGrid }}</span>
        </button>
        <button
          type="button"
          :class="[
            'flex items-center gap-2 px-3 py-1.5 min-h-[38px] rounded-lg text-xs font-bold transition-colors',
            viewMode === 'list'
              ? 'bg-[var(--brand-sun)] text-[var(--ink-on-sun)] border border-[var(--comic-border)] shadow-[1px_1px_0px_var(--shadow-ink)]'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
          ]"
          @click="viewMode = 'list'"
          :aria-pressed="viewMode === 'list'"
          :aria-label="c.viewModeList"
        >
          <List class="w-3.5 h-3.5" aria-hidden="true" />
          <span>{{ c.viewModeList }}</span>
        </button>
      </div>
    </div>

    <!-- 1. Balanced 2x3 Grid View (Single Multi-Column Card Grid on Page) -->
    <div
      v-if="viewMode === 'grid'"
      class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
    >
      <article
        v-for="(project, index) in projects"
        :key="'grid-' + project.title"
        data-work-card
        class="comic-panel-interactive bg-[var(--surface-panel)]"
      >
        <button
          type="button"
          class="w-full h-full p-5 sm:p-6 flex flex-col justify-between text-left cursor-pointer group rounded-[18px]"
          @click="emit('selectProject', project)"
          :aria-label="`${c.worksViewDetailsAria} ${project.title}`"
        >
          <div class="w-full">
            <div
              data-work-frame
              class="w-full aspect-video rounded-xl overflow-hidden border-[1.5px] border-[var(--comic-border)] bg-[var(--surface-subtle)] mb-5 relative"
            >
              <img
                v-if="project.screenshot"
                data-work-img
                :src="project.screenshot"
                :alt="project.title"
                class="w-full h-full object-cover will-change-transform"
              />
              <div v-else class="w-full h-full flex items-center justify-center bg-[var(--surface-subtle)] text-4xl font-black text-[var(--ink-muted)] font-mono">
                {{ project.title.substring(0, 2).toUpperCase() }}
              </div>

              <div class="absolute top-3 right-3">
                <span class="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[var(--brand-sun)] text-[var(--ink-on-sun)] border border-[var(--comic-border)] shadow-[1px_1px_0px_var(--shadow-ink)]">
                  {{ project.year }}
                </span>
              </div>

              <div class="absolute bottom-3 left-3">
                <span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[var(--surface-panel)] text-[var(--ink-primary)] border border-[var(--comic-border)]">
                  #0{{ index + 1 }}
                </span>
              </div>
            </div>

            <div class="flex items-start justify-between gap-4 mb-2">
              <h3 class="text-xl sm:text-2xl font-black tracking-tight text-[var(--ink-primary)] group-hover:text-[var(--brand-coral-text)] transition-colors">
                {{ project.title }}
              </h3>
              <span
                aria-hidden="true"
                class="w-8 h-8 rounded-xl border border-[var(--comic-border)] bg-[var(--surface-panel)] flex items-center justify-center group-hover:bg-[var(--brand-coral)] group-hover:text-[var(--ink-on-coral)] shadow-[1px_1px_0px_var(--shadow-ink)] transition-colors shrink-0"
              >
                <ArrowUpRight class="w-4 h-4" />
              </span>
            </div>

            <p class="font-mono text-xs font-bold text-[var(--brand-mint-text)] uppercase tracking-wider mb-3">
              {{ project.role }}
            </p>

            <p class="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed mb-6">
              {{ project.summary }}
            </p>
          </div>

          <div class="w-full flex flex-wrap gap-1.5 pt-4 border-t border-[var(--comic-border)]/15">
            <span
              v-for="tag in project.tags"
              :key="tag"
              class="comic-tag text-[10px] sm:text-[11px]"
            >
              {{ tag }}
            </span>
          </div>
        </button>
      </article>
    </div>

    <!-- 2. Editorial List View -->
    <div
      v-else
      ref="listRef"
      class="relative border-y border-[var(--comic-border)] divide-y divide-[var(--comic-border)]/25"
      @mousemove="handleMouseMove"
      @mouseleave="onProjectLeave"
    >
      <div
        v-for="(project, index) in projects"
        :key="'list-' + project.title"
        data-work-card
      >
        <button
          type="button"
          class="w-full py-5 px-2 sm:px-3 cursor-pointer hover:bg-[var(--surface-subtle)]/60 transition-colors group text-left"
          @mouseenter="onProjectEnter($event, index)"
          @click="emit('selectProject', project)"
          :aria-label="`${c.worksViewDetailsAria} ${project.title}`"
        >
          <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div class="flex items-center gap-4 sm:gap-6">
              <span class="font-mono text-sm sm:text-base font-black px-2.5 py-1 rounded bg-[var(--brand-sun)] text-[var(--ink-on-sun)] border border-[var(--comic-border)] shadow-[1px_1px_0px_var(--shadow-ink)] shrink-0">
                #0{{ index + 1 }}
              </span>
              <div>
                <h3 class="text-xl sm:text-2xl md:text-3xl font-black text-[var(--ink-primary)] group-hover:text-[var(--brand-coral-text)] transition-colors">
                  {{ project.title }}
                </h3>
                <p class="text-xs text-[var(--ink-muted)] font-medium mt-0.5">{{ project.role }} • {{ project.year }}</p>
              </div>
            </div>

            <div class="flex items-center gap-4 self-end md:self-center">
              <div class="hidden sm:flex flex-wrap gap-1">
                <span
                  v-for="tag in project.tags.slice(0, 3)"
                  :key="tag"
                  class="comic-tag text-[10px]"
                >
                  {{ tag }}
                </span>
              </div>
              <span
                aria-hidden="true"
                class="w-9 h-9 rounded-xl border border-[var(--comic-border)] bg-[var(--surface-panel)] flex items-center justify-center group-hover:bg-[var(--brand-coral)] group-hover:text-[var(--ink-on-coral)] shadow-[1px_1px_0px_var(--shadow-ink)] transition-colors"
              >
                <ArrowUpRight class="w-4 h-4" />
              </span>
            </div>
          </div>
        </button>
      </div>
    </div>

    <!-- Full-Width GitHub Repositories Footer Strip -->
    <a
      href="https://github.com/fatidaprilian?tab=repositories"
      target="_blank"
      rel="noopener noreferrer"
      class="mt-8 comic-panel-interactive p-5 sm:p-6 bg-[var(--surface-panel)] border-dashed hover:border-solid flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
      :aria-label="c.moreProjectsTitle"
    >
      <div class="flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-[var(--surface-subtle)] border border-[var(--comic-border)] flex items-center justify-center text-[var(--brand-coral)] shrink-0 shadow-[1.5px_1.5px_0px_var(--shadow-ink)]">
          <Github class="w-6 h-6" aria-hidden="true" />
        </div>
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h3 class="text-lg sm:text-xl font-black text-[var(--ink-primary)] group-hover:text-[var(--brand-coral-text)] transition-colors">
              {{ c.moreProjectsTitle }}
            </h3>
            <span class="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[var(--brand-sun)] text-[var(--ink-on-sun)] border border-[var(--comic-border)]">
              {{ c.worksMoreReposBadge }}
            </span>
          </div>
          <p class="text-xs sm:text-sm text-[var(--ink-muted)] mt-1">
            {{ c.moreProjectsSubtitle }}
          </p>
        </div>
      </div>

      <span class="font-mono text-xs font-bold text-[var(--brand-coral-text)] flex items-center gap-1.5 shrink-0 group-hover:underline">
        <span>{{ c.moreProjectsCta }}</span>
        <ArrowUpRight class="w-4 h-4" aria-hidden="true" />
      </span>
    </a>

    <!-- Floating Image Preview (List View only, skipped under reduced motion) -->
    <div
      v-if="viewMode === 'list' && !prefersReducedMotion"
      ref="revealRef"
      aria-hidden="true"
      class="pointer-events-none fixed top-0 left-0 z-50 overflow-hidden rounded-2xl border-2 border-[var(--comic-border)] bg-[var(--surface-panel)] shadow-comic-lg transition-[opacity,transform] duration-200 ease-out hidden md:block"
      :class="hoveredProjectIndex !== null ? 'opacity-100 scale-100' : 'opacity-0 scale-90'"
      style="width: 360px; height: 230px;"
    >
      <div
        v-for="(project, index) in projects"
        :key="'img-' + index"
        class="absolute inset-0 w-full h-full transition-opacity duration-300 ease-in-out"
        :class="hoveredProjectIndex === index ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'"
      >
        <img
          v-if="project.screenshot"
          :src="project.screenshot"
          :alt="project.title"
          class="w-full h-full object-cover"
        />
        <div v-else class="w-full h-full flex flex-col items-center justify-center bg-[var(--surface-subtle)] text-center p-6">
          <div class="w-14 h-14 rounded-2xl bg-[var(--surface-panel)] border-2 border-[var(--comic-border)] flex items-center justify-center font-mono text-2xl font-black text-[var(--brand-coral)] mb-2 shadow-[2px_2px_0px_var(--shadow-ink)]">
            {{ project.title.substring(0, 2).toUpperCase() }}
          </div>
          <p class="font-black text-base text-[var(--ink-primary)] tracking-tight">{{ project.title }}</p>
          <span class="font-mono text-xs font-bold text-[var(--brand-mint-text)] mt-0.5">{{ project.role }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
