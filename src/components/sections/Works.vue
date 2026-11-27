<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { ArrowUpRight, Check, Copy, Github, LayoutGrid, List, Terminal } from 'lucide-vue-next'
import gsap from 'gsap'
import Flip from 'gsap/Flip'
import ScrollTrigger from 'gsap/ScrollTrigger'
import ProjectVisual from '../visuals/ProjectVisual.vue'
import { useScrollMotion } from '../../composables/useScrollMotion'
import { spawnInkBurst } from '../../composables/useInkBurst'
import { useTactileSound } from '../../composables/useTactileSound'

gsap.registerPlugin(ScrollTrigger, Flip)

const props = defineProps({
  c: { type: Object, required: true },
  projects: { type: Array, required: true },
  lang: { type: String, default: 'id' }
})

const emit = defineEmits(['selectProject'])

const { prefersReducedMotion, refreshScrollTriggers } = useScrollMotion()
const { playClick, playSuccess } = useTactileSound()

const sectionRef = ref(null)
const viewMode = ref('grid')
const cmdCopied = ref(false)

const showcaseRef = ref(null)
const revealRef = ref(null)
const hoveredProjectIndex = ref(null)

const flagshipProject = computed(() => props.projects?.[0] || null)
const secondaryProjects = computed(() => props.projects?.slice(1) || [])

let xTo = null
let yTo = null
let rotTo = null
let lastPointerX = 0
let cmdTimer = null
let mm = null

const initQuickTo = () => {
  if (prefersReducedMotion.value) return
  if (revealRef.value && typeof window !== 'undefined') {
    gsap.set(revealRef.value, { xPercent: -50, yPercent: -50 })
    xTo = gsap.quickTo(revealRef.value, 'x', { duration: 0.24, ease: 'power2.out' })
    yTo = gsap.quickTo(revealRef.value, 'y', { duration: 0.24, ease: 'power2.out' })
    rotTo = gsap.quickTo(revealRef.value, 'rotation', { duration: 0.35, ease: 'power2.out' })
  }
}

const onProjectEnter = (e, index) => {
  if (viewMode.value !== 'list' || prefersReducedMotion.value) return
  hoveredProjectIndex.value = index
  if (!xTo || !yTo) initQuickTo()
  if (revealRef.value && e) {
    lastPointerX = e.clientX
    gsap.set(revealRef.value, { x: e.clientX, y: e.clientY, rotation: 0 })
  }
}

const handleMouseMove = (e) => {
  if (viewMode.value !== 'list' || prefersReducedMotion.value) return
  if (!xTo || !yTo) initQuickTo()
  if (xTo && yTo && hoveredProjectIndex.value !== null) {
    const dx = e.clientX - lastPointerX
    lastPointerX = e.clientX
    const tilt = Math.max(-7, Math.min(7, dx * 0.3))
    xTo(e.clientX)
    yTo(e.clientY)
    if (rotTo) rotTo(tilt)
  }
}

const onProjectLeave = () => {
  hoveredProjectIndex.value = null
  if (rotTo) rotTo(0)
}

const switchViewMode = async (nextMode, event) => {
  if (viewMode.value === nextMode) return
  if (event) spawnInkBurst(event)
  playClick()
  hoveredProjectIndex.value = null

  if (prefersReducedMotion.value || !showcaseRef.value) {
    viewMode.value = nextMode
    await nextTick()
    refreshScrollTriggers()
    return
  }

  const flipTargets = showcaseRef.value.querySelectorAll('[data-work-flip]')
  const state = Flip.getState(flipTargets)

  viewMode.value = nextMode
  await nextTick()

  if (nextMode === 'list') initQuickTo()

  Flip.from(state, {
    duration: 0.48,
    ease: 'power3.inOut',
    stagger: 0.03,
    nested: true,
    simple: true,
    onComplete: () => {
      refreshScrollTriggers()
    }
  })
}

const openProject = (project, event) => {
  if (event) spawnInkBurst(event)
  playClick()
  emit('selectProject', project)
}

const copyInstallCommand = async (cmd, event) => {
  if (!cmd) return
  if (event) spawnInkBurst(event)
  try {
    await navigator.clipboard.writeText(cmd)
    cmdCopied.value = true
    playSuccess()
    if (cmdTimer) clearTimeout(cmdTimer)
    cmdTimer = window.setTimeout(() => {
      cmdCopied.value = false
    }, 2400)
  } catch (_) {
    playClick()
  }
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
      gsap.set(cards, { y: 26, opacity: 0 })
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
        { scale: 1.1, yPercent: -5 },
        {
          scale: 1.1,
          yPercent: 5,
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

watch(
  () => props.lang,
  async () => {
    await nextTick()
    refreshScrollTriggers()
  }
)

onMounted(() => {
  initQuickTo()
  setupMotion()
})

onUnmounted(() => {
  if (cmdTimer) clearTimeout(cmdTimer)
  if (mm) {
    mm.revert()
    mm = null
  }
})
</script>

<template>
  <section id="works" ref="sectionRef" class="section-container" aria-labelledby="works-heading">
    <div class="mb-10 flex flex-col md:flex-row md:items-end justify-between border-b border-[var(--comic-border)]/25 pb-6 gap-6">
      <div class="flex items-baseline gap-3">
        <span class="fraunces-accent text-2xl sm:text-3xl text-[var(--brand-coral-text)]" aria-hidden="true">03</span>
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
          @click="switchViewMode('grid', $event)"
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
          @click="switchViewMode('list', $event)"
          :aria-pressed="viewMode === 'list'"
          :aria-label="c.viewModeList"
        >
          <List class="w-3.5 h-3.5" aria-hidden="true" />
          <span>{{ c.viewModeList }}</span>
        </button>
      </div>
    </div>

    <!-- Flagship Spotlight (Theme-Harmonious Editorial Surface) -->
    <article
      v-if="flagshipProject"
      data-work-card
      class="comic-panel bg-[var(--surface-panel)] border-[1.5px] border-[var(--comic-border)] shadow-comic-lg rounded-[22px] p-6 sm:p-8 lg:p-10 mb-10 relative overflow-hidden"
    >
      <div aria-hidden="true" class="absolute top-0 left-0 right-0 h-1 bg-[var(--brand-coral)]" />

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div class="lg:col-span-7 flex flex-col gap-5">
          <div class="flex flex-wrap items-center gap-2.5">
            <span class="font-mono text-xs font-black px-2.5 py-1 rounded-md bg-[var(--brand-sun)] text-[var(--ink-on-sun)] border border-[var(--comic-border)] shadow-[1px_1px_0px_var(--shadow-ink)]">
              {{ c.worksFlagshipLabel }}
            </span>
            <span class="font-mono text-xs font-bold text-[var(--ink-muted)]">
              {{ flagshipProject.plateCode }} · {{ flagshipProject.year }}
            </span>
          </div>

          <div>
            <h3 class="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[var(--ink-primary)]">
              {{ flagshipProject.title }}
            </h3>
            <p class="fraunces-accent text-base sm:text-lg text-[var(--brand-mint-text)] mt-1">
              {{ flagshipProject.role }}
            </p>
          </div>

          <p class="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed max-w-2xl">
            {{ flagshipProject.summary }}
          </p>

          <!-- Factual Architecture Strip -->
          <dl
            v-if="flagshipProject.flagshipMetrics?.length"
            class="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-xl bg-[var(--surface-subtle)] border border-[var(--comic-border)]/30 px-4 py-3.5"
          >
            <div v-for="metric in flagshipProject.flagshipMetrics" :key="metric.label">
              <dt class="font-mono text-[11px] font-semibold text-[var(--ink-muted)]">
                {{ metric.label }}
              </dt>
              <dd class="mt-1 font-mono text-lg sm:text-xl font-black tabular-nums text-[var(--ink-primary)]">
                {{ metric.value }}
              </dd>
            </div>
          </dl>

          <div class="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              class="btn-comic-primary min-h-[44px]"
              :data-cursor="c.cursorCaseStudy"
              @click="openProject(flagshipProject, $event)"
            >
              <span>{{ c.ctaDetails }}</span>
              <ArrowUpRight class="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              v-if="flagshipProject.liveUrl"
              :href="flagshipProject.liveUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-comic-secondary min-h-[44px]"
              :data-cursor="c.cursorOpenLink"
              @click="spawnInkBurst($event); playClick()"
            >
              <span>{{ c.drawerLiveSite }}</span>
              <ArrowUpRight class="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              v-if="flagshipProject.installCmd"
              type="button"
              class="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-[var(--comic-border)] bg-[var(--surface-subtle)] hover:border-[var(--brand-coral)] text-[var(--ink-primary)] font-mono text-xs font-bold transition-colors"
              :data-cursor="c.cursorCopy"
              @click="copyInstallCommand(flagshipProject.installCmd, $event)"
            >
              <Terminal class="w-3.5 h-3.5 text-[var(--brand-coral-text)] shrink-0" aria-hidden="true" />
              <span class="truncate max-w-[210px] sm:max-w-none">{{ flagshipProject.installCmd }}</span>
              <Check v-if="cmdCopied" class="w-3.5 h-3.5 text-[var(--brand-mint-text)] shrink-0" aria-hidden="true" />
              <Copy v-else class="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
            </button>

            <span class="sr-only" role="status" aria-live="polite">
              {{ cmdCopied ? c.worksCmdCopied : '' }}
            </span>
          </div>
        </div>

        <div class="lg:col-span-5">
          <button
            type="button"
            data-work-frame
            class="w-full aspect-video rounded-2xl overflow-hidden border-[1.5px] border-[var(--comic-border)] bg-[var(--surface-subtle)] block group cursor-pointer shadow-[2px_2px_0px_var(--shadow-ink)]"
            :data-cursor="c.cursorCaseStudy"
            :aria-label="`${c.worksViewDetailsAria} ${flagshipProject.title}`"
            @click="openProject(flagshipProject, $event)"
          >
            <ProjectVisual :project="flagshipProject" :lang="lang" imgAttr />
          </button>
        </div>
      </div>
    </article>

    <!-- GSAP Flip Morphing Showcase (Single Multi-Column Card Grid on Page) -->
    <div
      ref="showcaseRef"
      :class="
        viewMode === 'grid'
          ? 'grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8'
          : 'relative border-y border-[var(--comic-border)] divide-y divide-[var(--comic-border)]/25'
      "
      @mousemove="handleMouseMove"
      @mouseleave="onProjectLeave"
    >
      <article
        v-for="(project, index) in secondaryProjects"
        :key="project.title"
        :data-flip-id="`work-${project.plateCode}`"
        data-work-flip
        data-work-card
        :class="
          viewMode === 'grid'
            ? 'comic-panel-interactive bg-[var(--surface-panel)]'
            : ''
        "
      >
        <!-- Grid Mode Layout -->
        <button
          v-if="viewMode === 'grid'"
          type="button"
          class="w-full h-full p-5 sm:p-6 flex flex-col justify-between text-left cursor-pointer group rounded-[18px]"
          :data-cursor="c.cursorCaseStudy"
          @click="openProject(project, $event)"
          :aria-label="`${c.worksViewDetailsAria} ${project.title}`"
        >
          <div class="w-full">
            <div
              data-work-frame
              class="w-full aspect-video rounded-xl overflow-hidden border-[1.5px] border-[var(--comic-border)] bg-[var(--surface-subtle)] mb-5 relative"
            >
              <ProjectVisual :project="project" :lang="lang" imgAttr compact />

              <div class="absolute top-3 right-3">
                <span class="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[var(--brand-sun)] text-[var(--ink-on-sun)] border border-[var(--comic-border)] shadow-[1px_1px_0px_var(--shadow-ink)]">
                  {{ project.year }}
                </span>
              </div>

              <div class="absolute bottom-3 left-3">
                <span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[var(--surface-panel)] text-[var(--ink-primary)] border border-[var(--comic-border)]">
                  #0{{ index + 2 }}
                </span>
              </div>
            </div>

            <div class="flex items-start justify-between gap-4 mb-1.5">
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

            <p class="fraunces-accent text-sm text-[var(--brand-mint-text)] mb-3">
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

        <!-- List Mode Layout -->
        <button
          v-else
          type="button"
          class="w-full py-5 px-2 sm:px-3 cursor-pointer hover:bg-[var(--surface-subtle)]/60 transition-colors group text-left"
          :data-cursor="c.cursorCaseStudy"
          @mouseenter="onProjectEnter($event, index)"
          @click="openProject(project, $event)"
          :aria-label="`${c.worksViewDetailsAria} ${project.title}`"
        >
          <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div class="flex items-center gap-4 sm:gap-6">
              <span class="font-mono text-sm sm:text-base font-black px-2.5 py-1 rounded bg-[var(--brand-sun)] text-[var(--ink-on-sun)] border border-[var(--comic-border)] shadow-[1px_1px_0px_var(--shadow-ink)] shrink-0">
                #0{{ index + 2 }}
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
      </article>
    </div>

    <!-- Full-Width GitHub Repositories Footer Strip -->
    <a
      href="https://github.com/fatidaprilian?tab=repositories"
      target="_blank"
      rel="noopener noreferrer"
      class="mt-8 comic-panel-interactive p-5 sm:p-6 bg-[var(--surface-panel)] border-dashed hover:border-solid flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
      :data-cursor="c.cursorOpenLink"
      :aria-label="c.moreProjectsTitle"
      @click="spawnInkBurst($event); playClick()"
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

    <!-- Floating Preview Card (List View only, velocity-tilted, skipped under reduced motion) -->
    <div
      v-if="viewMode === 'list' && !prefersReducedMotion"
      ref="revealRef"
      aria-hidden="true"
      class="pointer-events-none fixed top-0 left-0 z-50 overflow-hidden rounded-2xl border-2 border-[var(--comic-border)] bg-[var(--surface-panel)] shadow-comic-lg transition-opacity duration-200 ease-out hidden md:block will-change-transform"
      :class="hoveredProjectIndex !== null ? 'opacity-100' : 'opacity-0'"
      style="width: 360px; height: 225px;"
    >
      <div
        v-for="(project, index) in secondaryProjects"
        :key="'preview-' + project.plateCode"
        class="absolute inset-0 w-full h-full transition-opacity duration-200 ease-in-out"
        :class="hoveredProjectIndex === index ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'"
      >
        <ProjectVisual :project="project" :lang="lang" compact />
      </div>
    </div>
  </section>
</template>
