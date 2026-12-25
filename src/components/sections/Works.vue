<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, LayoutGrid, List } from 'lucide-vue-next'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import ProjectVisual from '../visuals/ProjectVisual.vue'
import ProjectCard from '../ui/ProjectCard.vue'
import { useScrollMotion } from '../../composables/useScrollMotion'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps({
  c: { type: Object, required: true },
  projects: { type: Array, required: true },
  lang: { type: String, default: 'id' }
})

const emit = defineEmits(['selectProject'])

const { prefersReducedMotion, refreshScrollTriggers } = useScrollMotion()

const sectionRef = ref(null)
const mobileCarouselRef = ref(null)

const viewMode = ref('gallery') // 'gallery' | 'list'
const mobileSlideIndex = ref(0)
const copiedId = ref(null)

const flagshipProject = computed(() => props.projects?.[0] || null)
const secondaryProjects = computed(() => props.projects?.slice(1) || [])

const formattedMobileCounter = computed(() => {
  const total = String(secondaryProjects.value.length).padStart(2, '0')
  const current = String(mobileSlideIndex.value + 1).padStart(2, '0')
  return `${current} / ${total}`
})

const isWideFeature = (index) =>
  viewMode.value === 'gallery' &&
  index === secondaryProjects.value.length - 1 &&
  secondaryProjects.value.length % 2 === 1

let cmdTimer = null
let mm = null

const switchViewMode = (nextMode) => {
  if (viewMode.value === nextMode) return
  if (mm) {
    mm.revert()
    mm = null
  }
  viewMode.value = nextMode
  if (nextMode === 'gallery') {
    mobileSlideIndex.value = 0
  }
}

const onViewModeEntered = async () => {
  await nextTick()
  setupMotion()
  refreshScrollTriggers()
}

const onMobileCarouselScroll = () => {
  const el = mobileCarouselRef.value
  if (!el || !el.children.length) return
  const children = Array.from(el.children)
  const containerLeft = el.scrollLeft
  let closestIdx = 0
  let closestDist = Infinity
  const padLeft = parseFloat(getComputedStyle(el).paddingLeft) || 0

  children.forEach((child, idx) => {
    const dist = Math.abs(child.offsetLeft - padLeft - containerLeft)
    if (dist < closestDist) {
      closestDist = dist
      closestIdx = idx
    }
  })
  mobileSlideIndex.value = closestIdx
}

const scrollMobileToIndex = (targetIdx) => {
  const el = mobileCarouselRef.value
  const total = secondaryProjects.value.length
  if (!el || total <= 1) return
  const nextIndex = Math.max(0, Math.min(total - 1, targetIdx))
  const targetEl = el.children[nextIndex]
  if (!targetEl) return
  const padLeft = parseFloat(getComputedStyle(el).paddingLeft) || 0
  el.scrollTo({
    left: Math.max(0, targetEl.offsetLeft - padLeft),
    behavior: prefersReducedMotion.value ? 'auto' : 'smooth'
  })
  mobileSlideIndex.value = nextIndex
}

const openProject = (project) => {
  emit('selectProject', project)
}

const copyInstallCommand = async (id, cmd) => {
  if (!cmd) return
  try {
    await navigator.clipboard.writeText(cmd)
    copiedId.value = id
    if (cmdTimer) clearTimeout(cmdTimer)
    cmdTimer = window.setTimeout(() => {
      copiedId.value = null
    }, 2400)
  } catch (err) {
    console.warn('Clipboard copy failed:', err)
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

    const flagship = root.querySelector('[data-flagship-plate]')
    if (flagship) {
      gsap.from(flagship, {
        y: 14,
        duration: 0.4,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: flagship,
          start: 'top 88%',
          once: true,
          fastScrollEnd: true
        }
      })
    }

    const cards = root.querySelectorAll('[data-work-card]')
    if (cards.length) {
      const revealBatch = (batch) => {
        gsap.to(batch, {
          y: 0,
          duration: 0.38,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform'
        })
      }
      gsap.set(cards, { y: 14 })
      ScrollTrigger.batch(cards, {
        start: 'top 88%',
        once: true,
        onEnter: revealBatch,
        onEnterBack: revealBatch,
        onLeave: (batch) => {
          gsap.set(batch, { clearProps: 'transform' })
        }
      })
    }
  })

  mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
    const root = sectionRef.value
    if (!root) return
    const images = root.querySelectorAll('[data-work-img]')
    images.forEach((img) => {
      gsap.fromTo(
        img,
        { scale: 1.04, yPercent: -2 },
        {
          scale: 1.04,
          yPercent: 2,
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
    setupMotion()
    refreshScrollTriggers()
  }
)

onMounted(async () => {
  await nextTick()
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
  <section id="works" ref="sectionRef" class="section-container overflow-x-clip" aria-labelledby="works-heading">
    <div class="mb-8 sm:mb-10 flex flex-col md:flex-row md:items-end justify-between border-b border-[var(--border-hairline)] pb-5 sm:pb-6 gap-5 sm:gap-6">
      <h2 id="works-heading" class="display-section">{{ c.worksTitle }}</h2>

      <div class="w-full sm:w-auto grid grid-cols-2 sm:flex items-center bg-[var(--surface-panel)] border border-[var(--border-hairline)] rounded-full p-1 self-start md:self-auto gap-1 shadow-[var(--shadow-surface)]">
        <button
          type="button"
          :class="[
            'flex items-center justify-center gap-2 px-3.5 py-1.5 min-h-[44px] sm:min-h-[36px] rounded-full text-xs font-semibold transition-colors',
            viewMode === 'gallery'
              ? 'bg-[var(--ink-primary)] text-[var(--ink-inverse)]'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
          ]"
          @click="switchViewMode('gallery')"
          :aria-pressed="viewMode === 'gallery'"
          :aria-label="c.viewModeGrid"
        >
          <LayoutGrid class="w-3.5 h-3.5" aria-hidden="true" />
          <span>{{ c.viewModeGrid }}</span>
        </button>
        <button
          type="button"
          :class="[
            'flex items-center justify-center gap-2 px-3.5 py-1.5 min-h-[44px] sm:min-h-[36px] rounded-full text-xs font-semibold transition-colors',
            viewMode === 'list'
              ? 'bg-[var(--ink-primary)] text-[var(--ink-inverse)]'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
          ]"
          @click="switchViewMode('list')"
          :aria-pressed="viewMode === 'list'"
          :aria-label="c.viewModeList"
        >
          <List class="w-3.5 h-3.5" aria-hidden="true" />
          <span>{{ c.viewModeList }}</span>
        </button>
      </div>
    </div>

    <!-- Flagship Spotlight -->
    <article
      v-if="flagshipProject"
      data-flagship-plate
      class="studio-panel p-4 sm:p-7 lg:p-10 mb-8 sm:mb-10"
    >
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
        <div class="lg:col-span-7 flex flex-col gap-4 sm:gap-5">
          <div class="flex flex-wrap items-center gap-2.5">
            <span class="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[var(--accent-primary)] text-[var(--ink-on-accent)]">
              {{ c.worksFlagshipLabel }}
            </span>
            <span class="font-mono text-xs font-medium text-[var(--ink-muted)] tabular-nums">
              {{ flagshipProject.year }}
            </span>
          </div>

          <div>
            <h3 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[var(--ink-primary)]">
              {{ flagshipProject.title }}
            </h3>
            <p class="fraunces-accent text-base sm:text-lg text-[var(--ink-muted)] mt-1">
              {{ flagshipProject.role }}
            </p>
          </div>

          <p class="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed max-w-2xl">
            {{ flagshipProject.summary }}
          </p>

          <!-- Measured KPI Strip (only when real numeric metrics exist) -->
          <dl
            v-if="flagshipProject.flagshipMetrics?.length"
            class="grid grid-cols-1 sm:grid-cols-3 border-y border-[var(--border-hairline)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-hairline)] py-1.5 sm:py-3.5"
          >
            <div
              v-for="metric in flagshipProject.flagshipMetrics"
              :key="metric.label"
              class="py-2.5 first:pt-1.5 last:pb-1.5 sm:py-0 sm:px-4 first:sm:pl-0 last:sm:pr-0"
            >
              <dt class="font-mono text-[11px] font-medium text-[var(--ink-muted)]">
                {{ metric.label }}
              </dt>
              <dd class="mt-1 text-lg sm:text-xl font-bold font-mono tabular-nums text-[var(--ink-primary)]">
                {{ metric.value }}
              </dd>
            </div>
          </dl>

          <!-- Architectural Capabilities Strip (non-numeric) -->
          <ul
            v-else-if="flagshipProject.architectureSpecs?.length"
            class="flex flex-wrap gap-x-6 gap-y-2 border-y border-[var(--border-hairline)] py-3 text-xs sm:text-sm"
          >
            <li
              v-for="spec in flagshipProject.architectureSpecs"
              :key="spec.label"
              class="flex flex-col"
            >
              <span class="font-mono text-[11px] text-[var(--ink-muted)]">{{ spec.label }}</span>
              <span class="font-semibold text-[var(--ink-primary)]">{{ spec.value }}</span>
            </li>
          </ul>

          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
            <button
              type="button"
              class="btn-studio-primary w-full sm:w-auto justify-center min-h-[44px]"
              @click="openProject(flagshipProject)"
            >
              <span>{{ c.ctaDetails }}</span>
              <ArrowUpRight class="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              v-if="flagshipProject.liveUrl"
              :href="flagshipProject.liveUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-studio-secondary w-full sm:w-auto justify-center min-h-[44px]"
            >
              <span>{{ c.drawerLiveSite }}</span>
              <ArrowUpRight class="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div class="lg:col-span-5">
          <button
            type="button"
            data-work-frame
            class="group w-full aspect-video rounded-[12px] overflow-hidden border border-[var(--border-hairline)] hover:border-[var(--border-strong)] bg-[var(--surface-subtle)] block cursor-pointer transition-colors"
            :aria-label="`${c.worksViewDetailsAria} ${flagshipProject.title}`"
            @click="openProject(flagshipProject)"
          >
            <div class="w-full h-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
              <ProjectVisual :project="flagshipProject" :lang="lang" imgAttr />
            </div>
          </button>
        </div>
      </div>
    </article>

    <!-- Mobile Carousel Controls (Gallery Mode < md) -->
    <div
      v-if="viewMode === 'gallery' && secondaryProjects.length > 1"
      class="flex md:hidden items-center justify-between gap-3 mb-3.5"
    >
      <div class="flex items-center gap-3">
        <span class="font-mono text-xs font-bold text-[var(--ink-primary)] tabular-nums">
          {{ formattedMobileCounter }}
        </span>
        <div class="flex items-center gap-1.5" aria-hidden="true">
          <span
            v-for="(proj, idx) in secondaryProjects"
            :key="`dot-${proj.id}`"
            :class="[
              'w-2 h-2 rounded-full transition-[transform,background-color,opacity] duration-200',
              mobileSlideIndex === idx
                ? 'scale-100 opacity-100 bg-[var(--accent-primary)]'
                : 'scale-75 opacity-55 bg-[var(--border-strong)]'
            ]"
          />
        </div>
      </div>

      <div class="flex items-center gap-2">
        <button
          type="button"
          class="min-w-[44px] min-h-[44px] rounded-full border border-[var(--border-hairline)] bg-[var(--surface-panel)] text-[var(--ink-primary)] disabled:opacity-40 flex items-center justify-center transition-colors"
          :disabled="mobileSlideIndex <= 0"
          :aria-label="c.worksSlidePrev"
          @click="scrollMobileToIndex(mobileSlideIndex - 1)"
        >
          <ArrowLeft class="w-4 h-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          class="min-w-[44px] min-h-[44px] rounded-full border border-[var(--border-hairline)] bg-[var(--surface-panel)] text-[var(--ink-primary)] disabled:opacity-40 flex items-center justify-center transition-colors"
          :disabled="mobileSlideIndex >= secondaryProjects.length - 1"
          :aria-label="c.worksSlideNext"
          @click="scrollMobileToIndex(mobileSlideIndex + 1)"
        >
          <ArrowRight class="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>

    <!-- Gallery Grid (Mobile Scroll-Snap / Desktop 2-Col Balanced Grid) or Index Ledger -->
    <Transition name="works-view" mode="out-in" @after-enter="onViewModeEntered">
      <div
        :key="viewMode"
        ref="mobileCarouselRef"
        :class="
          viewMode === 'gallery'
            ? 'flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-2 scroll-pl-4 no-scrollbar md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-2 md:gap-6 lg:gap-7'
            : 'border-y border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]'
        "
        @scroll.passive="viewMode === 'gallery' ? onMobileCarouselScroll() : undefined"
      >
      <article
        v-for="(project, index) in secondaryProjects"
        :key="project.id"
        data-work-card
        :class="[
          viewMode === 'gallery'
            ? 'w-[86vw] max-w-[360px] shrink-0 snap-start md:w-auto md:max-w-none studio-panel-interactive p-4 sm:p-6'
            : '',
          isWideFeature(index) ? 'md:col-span-2' : ''
        ]"
      >
        <ProjectCard
          v-if="viewMode === 'gallery'"
          :project="project"
          :index="index"
          :c="c"
          :lang="lang"
          :wide="isWideFeature(index)"
          :copiedId="copiedId"
          @open="openProject"
          @copyCmd="copyInstallCommand"
        />

        <!-- Typographic Index Row -->
        <button
          v-else
          type="button"
          class="w-full py-4 sm:py-5 px-1 sm:px-3 cursor-pointer hover:bg-[var(--surface-subtle)]/70 transition-colors group text-left min-h-[60px]"
          @click="openProject(project)"
          :aria-label="`${c.worksViewDetailsAria} ${project.title}`"
        >
          <div class="flex items-center justify-between gap-3 sm:gap-4">
            <div class="flex items-baseline gap-3 sm:gap-4 min-w-0 flex-1">
              <span class="font-mono text-xs font-semibold text-[var(--ink-muted)] tabular-nums shrink-0">
                {{ String(index + 1).padStart(2, '0') }}
              </span>
              <div class="min-w-0">
                <h3 class="text-lg sm:text-2xl font-extrabold tracking-tight text-[var(--ink-primary)] group-hover:text-[var(--accent-primary-text)] transition-colors leading-snug">
                  {{ project.title }}
                </h3>
                <p class="text-xs text-[var(--ink-muted)] font-medium mt-0.5 tabular-nums truncate">
                  {{ project.role }} · {{ project.year }}
                </p>
              </div>
            </div>

            <div class="flex items-center gap-4 shrink-0">
              <div class="hidden md:flex flex-wrap gap-1.5">
                <span
                  v-for="tag in project.tags.slice(0, 3)"
                  :key="tag"
                  class="studio-tag text-[10px]"
                >
                  {{ tag }}
                </span>
              </div>
              <span
                aria-hidden="true"
                class="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-panel)] flex items-center justify-center group-hover:bg-[var(--ink-primary)] group-hover:text-[var(--ink-inverse)] group-hover:border-transparent transition-colors shrink-0"
              >
                <ArrowUpRight class="w-4 h-4" />
              </span>
            </div>
          </div>
        </button>
      </article>
      </div>
    </Transition>

    <span class="sr-only" role="status" aria-live="polite">
      {{ copiedId ? c.worksCmdCopied : '' }}
    </span>

    <!-- GitHub Repositories Link Strip -->
    <a
      href="https://github.com/fatidaprilian?tab=repositories"
      target="_blank"
      rel="noopener noreferrer"
      class="mt-8 sm:mt-10 studio-panel-interactive p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
      :aria-label="c.moreProjectsTitle"
    >
      <div class="flex items-center gap-3.5 sm:gap-4 min-w-0">
        <div class="w-11 h-11 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--ink-primary)] shrink-0">
          <Github class="w-5 h-5" aria-hidden="true" />
        </div>
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2.5">
            <h3 class="text-base sm:text-lg font-extrabold text-[var(--ink-primary)] group-hover:text-[var(--accent-primary-text)] transition-colors">
              {{ c.moreProjectsTitle }}
            </h3>
            <span class="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[var(--surface-subtle)] text-[var(--ink-primary)] border border-[var(--border-hairline)]">
              {{ c.worksMoreReposBadge }}
            </span>
          </div>
          <p class="text-xs sm:text-sm text-[var(--ink-muted)] mt-1">
            {{ c.moreProjectsSubtitle }}
          </p>
        </div>
      </div>

      <span class="font-mono text-xs font-semibold text-[var(--ink-primary)] flex items-center gap-1.5 shrink-0 group-hover:underline">
        <span>{{ c.moreProjectsCta }}</span>
        <ArrowUpRight class="w-4 h-4" aria-hidden="true" />
      </span>
    </a>
  </section>
</template>

<style scoped>
.works-view-enter-active {
  transition: opacity 160ms ease, transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}
.works-view-leave-active {
  transition: opacity 140ms ease, transform 160ms cubic-bezier(0.22, 1, 0.36, 1);
}
.works-view-enter-from {
  opacity: 0;
  transform: translate3d(0, 6px, 0);
}
.works-view-leave-to {
  opacity: 0;
  transform: translate3d(0, -4px, 0);
}

@media (prefers-reduced-motion: reduce) {
  .works-view-enter-from,
  .works-view-leave-to {
    transform: none;
  }
}
</style>
