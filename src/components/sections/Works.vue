<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, Github, LayoutGrid, List, Terminal } from 'lucide-vue-next'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import ProjectVisual from '../visuals/ProjectVisual.vue'
import { useScrollMotion } from '../../composables/useScrollMotion'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps({
  c: { type: Object, required: true },
  projects: { type: Array, required: true },
  lang: { type: String, default: 'id' }
})

const emit = defineEmits(['selectProject'])

const { prefersReducedMotion, refreshScrollTriggers, scrollToY } = useScrollMotion()

const sectionRef = ref(null)
const pinWrapRef = ref(null)
const pinViewportRef = ref(null)
const pinTrackRef = ref(null)
const revealRef = ref(null)
const mobileCarouselRef = ref(null)

const viewMode = ref('gallery') // 'gallery' | 'list'
const isDesktopTall = ref(false)
const activeSlideIndex = ref(0)
const mobileSlideIndex = ref(0)
const hoveredProjectIndex = ref(null)
const copiedId = ref(null)

const flagshipProject = computed(() => props.projects?.[0] || null)
const secondaryProjects = computed(() => props.projects?.slice(1) || [])
const isPinnedLayout = computed(
  () => viewMode.value === 'gallery' && isDesktopTall.value && !prefersReducedMotion.value
)

const formattedSlideCounter = computed(() => {
  const total = String(secondaryProjects.value.length).padStart(2, '0')
  const current = String(activeSlideIndex.value + 1).padStart(2, '0')
  return `${current} / ${total}`
})

const formattedMobileCounter = computed(() => {
  const total = String(secondaryProjects.value.length).padStart(2, '0')
  const current = String(mobileSlideIndex.value + 1).padStart(2, '0')
  return `${current} / ${total}`
})

const isFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

const isWideFeature = (index) =>
  viewMode.value === 'gallery' &&
  !isPinnedLayout.value &&
  index === secondaryProjects.value.length - 1 &&
  secondaryProjects.value.length % 2 === 1

let desktopMedia = null
let pinTrigger = null
let xTo = null
let yTo = null
let rotTo = null
let lastPointerX = 0
let cmdTimer = null
let mm = null

const updateDesktopQuery = () => {
  if (typeof window === 'undefined') return
  isDesktopTall.value = window.matchMedia('(min-width: 1024px) and (min-height: 680px)').matches
}

const initQuickTo = () => {
  if (prefersReducedMotion.value || viewMode.value !== 'list' || !isFinePointer()) return
  if (revealRef.value && typeof window !== 'undefined') {
    gsap.set(revealRef.value, { xPercent: -50, yPercent: -50 })
    xTo = gsap.quickTo(revealRef.value, 'x', { duration: 0.22, ease: 'power2.out' })
    yTo = gsap.quickTo(revealRef.value, 'y', { duration: 0.22, ease: 'power2.out' })
    rotTo = gsap.quickTo(revealRef.value, 'rotation', { duration: 0.32, ease: 'power2.out' })
  }
}

const resetQuickTo = () => {
  hoveredProjectIndex.value = null
  xTo = null
  yTo = null
  rotTo = null
}

const onProjectEnter = (e, index) => {
  if (viewMode.value !== 'list' || prefersReducedMotion.value || !isFinePointer()) return
  hoveredProjectIndex.value = index
  if (!xTo || !yTo) initQuickTo()
  if (revealRef.value && e) {
    lastPointerX = e.clientX
    gsap.set(revealRef.value, { x: e.clientX, y: e.clientY, rotation: 0 })
  }
}

const handleMouseMove = (e) => {
  if (viewMode.value !== 'list' || prefersReducedMotion.value || !isFinePointer()) return
  if (!xTo || !yTo) initQuickTo()
  if (xTo && yTo && hoveredProjectIndex.value !== null) {
    const dx = e.clientX - lastPointerX
    lastPointerX = e.clientX
    const tilt = Math.max(-7, Math.min(7, dx * 0.28))
    xTo(e.clientX)
    yTo(e.clientY)
    if (rotTo) rotTo(tilt)
  }
}

const onProjectLeave = () => {
  hoveredProjectIndex.value = null
  if (rotTo) rotTo(0)
}

const switchViewMode = async (nextMode) => {
  if (viewMode.value === nextMode) return
  resetQuickTo()

  if (mm) {
    mm.revert()
    mm = null
  }
  pinTrigger = null

  viewMode.value = nextMode
  await nextTick()

  if (nextMode === 'list') {
    initQuickTo()
  }

  setupMotion()
  refreshScrollTriggers()
}

const scrollToSlide = (delta) => {
  const total = secondaryProjects.value.length
  if (total <= 1 || !pinTrigger) return
  const nextIndex = Math.max(0, Math.min(total - 1, activeSlideIndex.value + delta))
  const progress = nextIndex / (total - 1)
  const targetY = pinTrigger.start + progress * (pinTrigger.end - pinTrigger.start)
  scrollToY(targetY)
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
  pinTrigger = null
  if (!sectionRef.value) return

  mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const root = sectionRef.value
    if (!root) return

    const flagship = root.querySelector('[data-flagship-plate]')
    if (flagship) {
      gsap.fromTo(
        flagship,
        { clipPath: 'inset(3% 2% 3% 2% round 16px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 14px)',
          ease: 'none',
          scrollTrigger: {
            trigger: flagship,
            start: 'top 90%',
            end: 'top 42%',
            scrub: 0.45
          }
        }
      )
    }

    if (isPinnedLayout.value && pinWrapRef.value && pinViewportRef.value && pinTrackRef.value) {
      const getScrollAmount = () =>
        Math.max(0, pinTrackRef.value.scrollWidth - pinViewportRef.value.clientWidth)

      const tween = gsap.to(pinTrackRef.value, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinWrapRef.value,
          pin: true,
          scrub: 0.65,
          start: 'top 82px',
          end: () => `+=${Math.max(360, getScrollAmount())}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const total = secondaryProjects.value.length
            if (total > 1) {
              activeSlideIndex.value = Math.min(
                total - 1,
                Math.max(0, Math.round(self.progress * (total - 1)))
              )
            }
          }
        }
      })
      pinTrigger = tween.scrollTrigger
    } else {
      const cards = root.querySelectorAll('[data-work-card]')
      if (cards.length) {
        gsap.set(cards, { y: 18 })
        ScrollTrigger.batch(cards, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              y: 0,
              duration: 0.45,
              stagger: 0.07,
              ease: 'power2.out',
              clearProps: 'transform'
            })
          }
        })
      }
    }

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const images = root.querySelectorAll('[data-work-img]')
      images.forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.08, yPercent: -4 },
          {
            scale: 1.08,
            yPercent: 4,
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
  })
}

watch(
  [isPinnedLayout, () => props.lang],
  async () => {
    await nextTick()
    setupMotion()
    refreshScrollTriggers()
  }
)

onMounted(async () => {
  updateDesktopQuery()
  if (typeof window !== 'undefined') {
    desktopMedia = window.matchMedia('(min-width: 1024px) and (min-height: 680px)')
    if (desktopMedia.addEventListener) desktopMedia.addEventListener('change', updateDesktopQuery)
    else desktopMedia.addListener(updateDesktopQuery)
  }

  await nextTick()
  initQuickTo()
  setupMotion()
})

onUnmounted(() => {
  if (cmdTimer) clearTimeout(cmdTimer)
  if (desktopMedia) {
    if (desktopMedia.removeEventListener) desktopMedia.removeEventListener('change', updateDesktopQuery)
    else desktopMedia.removeListener(updateDesktopQuery)
  }
  if (mm) {
    mm.revert()
    mm = null
  }
  pinTrigger = null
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
      class="studio-panel p-4 sm:p-7 lg:p-10 mb-8 sm:mb-12 relative overflow-hidden"
    >
      <div aria-hidden="true" class="absolute top-0 left-0 right-0 h-[2px] bg-[var(--accent-primary)]" />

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
            <p class="fraunces-accent text-base sm:text-lg text-[var(--accent-verify-text)] mt-1">
              {{ flagshipProject.role }}
            </p>
          </div>

          <p class="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed max-w-2xl">
            {{ flagshipProject.summary }}
          </p>

          <!-- Architectural Spec Strip -->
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
              <dd class="mt-1 text-sm sm:text-base font-bold text-[var(--ink-primary)]">
                {{ metric.value }}
              </dd>
            </div>
          </dl>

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
            class="figma-frame w-full aspect-video rounded-[12px] overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-subtle)] block group cursor-pointer"
            :aria-label="`${c.worksViewDetailsAria} ${flagshipProject.title}`"
            @click="openProject(flagshipProject)"
          >
            <span class="figma-handle -top-[4px] -left-[4px]" aria-hidden="true" />
            <span class="figma-handle -top-[4px] -right-[4px]" aria-hidden="true" />
            <span class="figma-handle -bottom-[4px] -left-[4px]" aria-hidden="true" />
            <span class="figma-handle -bottom-[4px] -right-[4px]" aria-hidden="true" />
            <ProjectVisual :project="flagshipProject" :lang="lang" imgAttr />
          </button>
        </div>
      </div>
    </article>

    <!-- Desktop Pinned Horizontal Showcase (Gallery Mode) -->
    <div
      v-if="isPinnedLayout"
      ref="pinWrapRef"
      class="relative"
    >
      <div class="flex items-center justify-between gap-4 mb-5">
        <span class="font-mono text-xs font-bold text-[var(--ink-primary)] tabular-nums">
          {{ formattedSlideCounter }}
        </span>

        <div class="flex items-center gap-2">
          <button
            type="button"
            class="min-w-[44px] min-h-[44px] rounded-full border border-[var(--border-hairline)] bg-[var(--surface-panel)] hover:bg-[var(--surface-subtle)] text-[var(--ink-primary)] disabled:opacity-40 flex items-center justify-center transition-colors"
            :disabled="activeSlideIndex <= 0"
            :aria-label="c.worksSlidePrev"
            @click="scrollToSlide(-1)"
          >
            <ArrowLeft class="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="min-w-[44px] min-h-[44px] rounded-full border border-[var(--border-hairline)] bg-[var(--surface-panel)] hover:bg-[var(--surface-subtle)] text-[var(--ink-primary)] disabled:opacity-40 flex items-center justify-center transition-colors"
            :disabled="activeSlideIndex >= secondaryProjects.length - 1"
            :aria-label="c.worksSlideNext"
            @click="scrollToSlide(1)"
          >
            <ArrowRight class="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div ref="pinViewportRef" class="-mx-2 px-2 py-2">
        <div
          ref="pinTrackRef"
          class="flex gap-7 w-max will-change-transform"
        >
          <article
            v-for="(project, index) in secondaryProjects"
            :key="project.id"
            class="studio-panel-interactive w-[clamp(360px,41vw,500px)] shrink-0 p-5 sm:p-6 flex flex-col justify-between gap-5"
          >
            <div>
              <!-- Index & Year Metadata Outside Visual Frame -->
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="font-mono text-[11px] font-semibold text-[var(--ink-muted)] tabular-nums">
                  {{ String(index + 1).padStart(2, '0') }} · {{ project.year }}
                </span>
                <button
                  type="button"
                  class="min-w-[44px] min-h-[44px] rounded-full border border-[var(--border-hairline)] bg-[var(--surface-panel)] hover:bg-[var(--accent-select)] hover:text-[var(--ink-on-select)] hover:border-transparent flex items-center justify-center transition-colors"
                  :aria-label="`${c.worksViewDetailsAria} ${project.title}`"
                  @click="openProject(project)"
                >
                  <ArrowUpRight class="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <!-- Visual Frame -->
              <button
                v-if="project.screenshot"
                type="button"
                data-work-frame
                class="figma-frame w-full aspect-video rounded-[10px] overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-subtle)] mb-5 block cursor-pointer"
                :aria-label="`${c.worksViewDetailsAria} ${project.title}`"
                @click="openProject(project)"
              >
                <span class="figma-handle -top-[4px] -left-[4px]" aria-hidden="true" />
                <span class="figma-handle -top-[4px] -right-[4px]" aria-hidden="true" />
                <span class="figma-handle -bottom-[4px] -left-[4px]" aria-hidden="true" />
                <span class="figma-handle -bottom-[4px] -right-[4px]" aria-hidden="true" />
                <ProjectVisual :project="project" :lang="lang" imgAttr compact />
              </button>
              <div
                v-else
                data-work-frame
                class="figma-frame w-full aspect-video rounded-[10px] overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-subtle)] mb-5"
              >
                <span class="figma-handle -top-[4px] -left-[4px]" aria-hidden="true" />
                <span class="figma-handle -top-[4px] -right-[4px]" aria-hidden="true" />
                <span class="figma-handle -bottom-[4px] -left-[4px]" aria-hidden="true" />
                <span class="figma-handle -bottom-[4px] -right-[4px]" aria-hidden="true" />
                <ProjectVisual :project="project" :lang="lang" />
              </div>

              <button
                type="button"
                class="text-left group block w-full"
                @click="openProject(project)"
              >
                <h3 class="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--ink-primary)] group-hover:text-[var(--accent-select)] transition-colors">
                  {{ project.title }}
                </h3>
              </button>

              <p class="fraunces-accent text-sm text-[var(--accent-verify-text)] mt-0.5 mb-2.5">
                {{ project.role }}
              </p>

              <p class="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                {{ project.summary }}
              </p>
            </div>

            <div class="flex flex-col gap-3 pt-4 border-t border-[var(--border-hairline)]">
              <button
                v-if="project.installCmd"
                type="button"
                class="inline-flex items-center justify-between gap-2 w-full px-3 py-2 min-h-[44px] rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] hover:border-[var(--accent-select)] text-[var(--ink-primary)] font-mono text-[11px] font-semibold transition-colors"
                @click="copyInstallCommand(project.id, project.installCmd)"
              >
                <span class="inline-flex items-center gap-2 min-w-0">
                  <Terminal class="w-3.5 h-3.5 text-[var(--accent-primary-text)] shrink-0" aria-hidden="true" />
                  <span class="truncate">{{ project.installCmd }}</span>
                </span>
                <Check v-if="copiedId === project.id" class="w-3.5 h-3.5 text-[var(--accent-verify-text)] shrink-0" aria-hidden="true" />
                <Copy v-else class="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
              </button>

              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="tag in project.tags"
                  :key="tag"
                  class="studio-tag text-[10px] sm:text-[11px]"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>

    <!-- Responsive Mobile Scroll-Snap Carousel (<768px) / Tablet Grid (768-1023px) & Studio Index Mode -->
    <div v-else>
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
                'h-1.5 rounded-full transition-[width,background-color] duration-200',
                mobileSlideIndex === idx ? 'w-4 bg-[var(--accent-primary)]' : 'w-1.5 bg-[var(--border-strong)]'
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

      <div
        ref="mobileCarouselRef"
        :class="
          viewMode === 'gallery'
            ? 'flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-2 scroll-pl-4 no-scrollbar md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-2 md:gap-6 lg:gap-8'
            : 'relative border-y border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]'
        "
        @scroll.passive="viewMode === 'gallery' ? onMobileCarouselScroll() : undefined"
        @mousemove="handleMouseMove"
        @mouseleave="onProjectLeave"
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
          <!-- Responsive Gallery Card -->
          <div
            v-if="viewMode === 'gallery'"
            :class="
              isWideFeature(index)
                ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center'
                : 'flex flex-col justify-between h-full gap-4 sm:gap-5'
            "
          >
            <div :class="isWideFeature(index) ? 'lg:col-span-6' : ''">
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="font-mono text-[11px] font-semibold text-[var(--ink-muted)] tabular-nums">
                  {{ String(index + 1).padStart(2, '0') }} · {{ project.year }}
                </span>
                <button
                  type="button"
                  class="min-w-[44px] min-h-[44px] rounded-full border border-[var(--border-hairline)] bg-[var(--surface-panel)] hover:bg-[var(--accent-select)] hover:text-[var(--ink-on-select)] hover:border-transparent flex items-center justify-center transition-colors"
                  :aria-label="`${c.worksViewDetailsAria} ${project.title}`"
                  @click="openProject(project)"
                >
                  <ArrowUpRight class="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <button
                v-if="project.screenshot"
                type="button"
                data-work-frame
                class="figma-frame w-full aspect-video rounded-[10px] overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-subtle)] block cursor-pointer"
                :aria-label="`${c.worksViewDetailsAria} ${project.title}`"
                @click="openProject(project)"
              >
                <ProjectVisual :project="project" :lang="lang" imgAttr compact />
              </button>
              <div
                v-else
                data-work-frame
                class="figma-frame w-full min-h-[220px] sm:aspect-video rounded-[10px] overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-subtle)]"
              >
                <ProjectVisual :project="project" :lang="lang" />
              </div>
            </div>

            <div
              :class="
                isWideFeature(index)
                  ? 'lg:col-span-6 flex flex-col justify-between h-full gap-4'
                  : 'flex flex-col flex-1 justify-between gap-4'
              "
            >
              <div>
                <button
                  type="button"
                  class="text-left group block w-full"
                  @click="openProject(project)"
                >
                  <h3 class="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--ink-primary)] group-hover:text-[var(--accent-select)] transition-colors">
                    {{ project.title }}
                  </h3>
                </button>

                <p class="fraunces-accent text-sm text-[var(--accent-verify-text)] mt-0.5 mb-2.5">
                  {{ project.role }}
                </p>

                <p class="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  {{ project.summary }}
                </p>
              </div>

              <div class="flex flex-col gap-3 pt-4 border-t border-[var(--border-hairline)]">
                <button
                  v-if="project.installCmd"
                  type="button"
                  class="inline-flex items-center justify-between gap-2 w-full px-3 py-2 min-h-[44px] rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] hover:border-[var(--accent-select)] text-[var(--ink-primary)] font-mono text-[11px] font-semibold transition-colors"
                  @click="copyInstallCommand(project.id, project.installCmd)"
                >
                  <span class="inline-flex items-center gap-2 min-w-0">
                    <Terminal class="w-3.5 h-3.5 text-[var(--accent-primary-text)] shrink-0" aria-hidden="true" />
                    <span class="truncate">{{ project.installCmd }}</span>
                  </span>
                  <Check v-if="copiedId === project.id" class="w-3.5 h-3.5 text-[var(--accent-verify-text)] shrink-0" aria-hidden="true" />
                  <Copy v-else class="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
                </button>

                <div class="flex flex-wrap gap-1.5">
                  <span
                    v-for="tag in project.tags"
                    :key="tag"
                    class="studio-tag text-[10px] sm:text-[11px]"
                  >
                    {{ tag }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Studio Index Row (List Mode) -->
          <button
            v-else
            type="button"
            class="w-full py-4 sm:py-5 px-1 sm:px-3 cursor-pointer hover:bg-[var(--surface-subtle)]/60 transition-colors group text-left min-h-[60px]"
            @mouseenter="onProjectEnter($event, index)"
            @click="openProject(project)"
            :aria-label="`${c.worksViewDetailsAria} ${project.title}`"
          >
            <div class="flex items-center justify-between gap-3 sm:gap-4">
              <div class="flex items-baseline gap-3 sm:gap-4 min-w-0 flex-1">
                <span class="font-mono text-xs font-semibold text-[var(--ink-muted)] tabular-nums shrink-0">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>
                <div class="min-w-0">
                  <h3 class="text-lg sm:text-2xl md:text-3xl font-extrabold tracking-tight text-[var(--ink-primary)] group-hover:text-[var(--accent-select)] transition-colors leading-snug">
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
                  class="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-panel)] flex items-center justify-center group-hover:bg-[var(--accent-select)] group-hover:text-[var(--ink-on-select)] group-hover:border-transparent transition-colors shrink-0"
                >
                  <ArrowUpRight class="w-4 h-4" />
                </span>
              </div>
            </div>
          </button>
        </article>
      </div>
    </div>

    <span class="sr-only" role="status" aria-live="polite">
      {{ copiedId ? c.worksCmdCopied : '' }}
    </span>

    <!-- Full-Width GitHub Repositories Footer Strip -->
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
            <h3 class="text-base sm:text-lg font-extrabold text-[var(--ink-primary)] group-hover:text-[var(--accent-select)] transition-colors">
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

      <span class="font-mono text-xs font-semibold text-[var(--accent-select)] flex items-center gap-1.5 shrink-0 group-hover:underline">
        <span>{{ c.moreProjectsCta }}</span>
        <ArrowUpRight class="w-4 h-4" aria-hidden="true" />
      </span>
    </a>

    <!-- Floating Preview Stage (Index View only, velocity-tilted, skipped under reduced motion) -->
    <div
      v-if="viewMode === 'list' && !prefersReducedMotion"
      ref="revealRef"
      aria-hidden="true"
      class="pointer-events-none fixed top-0 left-0 z-50 overflow-hidden rounded-[12px] border border-[var(--accent-select)] bg-[var(--surface-panel)] shadow-[var(--shadow-float)] transition-opacity duration-200 ease-out hidden md:block will-change-transform"
      :class="hoveredProjectIndex !== null ? 'opacity-100' : 'opacity-0'"
      style="width: 360px; height: 225px;"
    >
      <div
        v-for="(project, index) in secondaryProjects"
        :key="'preview-' + project.id"
        class="absolute inset-0 w-full h-full transition-opacity duration-200 ease-in-out"
        :class="hoveredProjectIndex === index ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'"
      >
        <ProjectVisual :project="project" :lang="lang" compact :interactive="false" />
      </div>
    </div>
  </section>
</template>
