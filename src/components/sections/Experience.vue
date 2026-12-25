<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { Award, ExternalLink, GraduationCap } from 'lucide-vue-next'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useScrollMotion } from '../../composables/useScrollMotion'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps({
  c: { type: Object, required: true },
  profile: { type: Object, required: true }
})

const { prefersReducedMotion, refreshScrollTriggers } = useScrollMotion()
const sectionRef = ref(null)
const activeItemIndex = ref(0)
let mm = null

const extractYear = (period = '') => {
  const match = period.match(/\d{4}/)
  return match ? match[0] : ''
}

const uniqueYears = computed(() => {
  const seen = []
  ;(props.profile?.timelineItems || []).forEach((item) => {
    const yr = extractYear(item.period)
    if (yr && !seen.includes(yr)) seen.push(yr)
  })
  return seen.length ? seen : ['2026']
})

const activeYearIndex = computed(() => {
  const currentItem = props.profile?.timelineItems?.[activeItemIndex.value]
  const yr = extractYear(currentItem?.period)
  const idx = uniqueYears.value.indexOf(yr)
  return idx >= 0 ? idx : 0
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

    const listEl = root.querySelector('[data-timeline-list]')
    const spineFill = root.querySelector('[data-timeline-fill]')
    const items = root.querySelectorAll('[data-timeline-item]')

    if (listEl && spineFill) {
      gsap.fromTo(
        spineFill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: listEl,
            start: 'top 65%',
            end: 'bottom 55%',
            scrub: 0.4
          }
        }
      )
    }

    items.forEach((item, index) => {
      const node = item.querySelector('[data-timeline-node]')
      const cardBody = item.querySelector('[data-timeline-content]')

      if (cardBody) {
        gsap.from(cardBody, {
          y: 14,
          duration: 0.42,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: item,
            start: 'top 86%',
            once: true,
            fastScrollEnd: true
          }
        })
      }

      ScrollTrigger.create({
        trigger: item,
        start: 'top 56%',
        end: 'bottom 56%',
        onEnter: () => {
          activeItemIndex.value = index
          if (node) node.setAttribute('data-active', 'true')
        },
        onEnterBack: () => {
          activeItemIndex.value = index
          if (node) node.setAttribute('data-active', 'true')
        },
        onLeaveBack: () => {
          if (index > 0) activeItemIndex.value = index - 1
          if (node) node.setAttribute('data-active', 'false')
        }
      })
    })
  })
}

watch(
  () => props.profile?.timelineItems,
  async () => {
    await nextTick()
    setupMotion()
    refreshScrollTriggers()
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
  <section id="experience" ref="sectionRef" class="section-container" aria-labelledby="experience-heading">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start mb-10 sm:mb-16">
      <!-- Sticky Left Editorial Column with Mechanical Slot-Roll Year Counter -->
      <div class="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-6">
        <h2 id="experience-heading" class="display-section">{{ c.experienceTitle }}</h2>

        <div class="hidden lg:flex flex-col gap-1 pt-4 border-t border-[var(--border-hairline)]">
          <span class="font-mono text-[11px] font-medium text-[var(--ink-muted)]">
            {{ c.experienceActiveYearLabel }}
          </span>
          <div
            v-if="prefersReducedMotion"
            aria-hidden="true"
            class="font-mono text-4xl font-extrabold tracking-tight text-[var(--ink-primary)] tabular-nums"
          >
            {{ uniqueYears[activeYearIndex] }}
          </div>
          <div
            v-else
            class="h-[46px] overflow-hidden font-mono text-4xl font-extrabold tracking-tight text-[var(--ink-primary)] tabular-nums"
            aria-hidden="true"
          >
            <div
              class="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              :style="{ transform: `translate3d(0, -${activeYearIndex * 46}px, 0)` }"
            >
              <div
                v-for="yr in uniqueYears"
                :key="yr"
                class="h-[46px] leading-[46px]"
              >
                {{ yr }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Connected Vertical Timeline (spine track sits OUTSIDE <ol> for valid HTML5) -->
      <div class="lg:col-span-8">
        <div class="relative pl-6 sm:pl-10">
          <div class="timeline-spine-track" aria-hidden="true">
            <div data-timeline-fill class="timeline-spine-fill" />
          </div>

          <ol data-timeline-list class="space-y-5 sm:space-y-10">
            <li
              v-for="item in profile.timelineItems"
              :key="`${item.period}-${item.title}`"
              data-timeline-item
              class="relative bg-[var(--surface-panel)] border border-[var(--border-hairline)] rounded-xl p-4 sm:bg-transparent sm:border-0 sm:rounded-none sm:p-0 sm:pb-8 sm:border-b sm:border-[var(--border-hairline)] sm:last:border-b-0 sm:last:pb-0"
            >
              <span
                data-timeline-node
                data-active="false"
                aria-hidden="true"
                class="absolute -left-6 sm:-left-10 top-5 sm:top-1.5 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border-2 border-[var(--border-strong)] bg-[var(--surface-panel)] data-[active=true]:bg-[var(--accent-primary)] data-[active=true]:border-[var(--accent-primary)] data-[active=true]:scale-110 transition-[transform,background-color,border-color] duration-200"
              />

              <div data-timeline-content class="flex flex-col md:flex-row md:items-start justify-between gap-3 sm:gap-6">
                <div class="flex flex-col gap-2 max-w-2xl">
                  <div class="flex flex-wrap items-center gap-2">
                    <h3 class="text-lg sm:text-2xl font-extrabold text-[var(--ink-primary)] tracking-tight">
                      {{ item.title }}
                    </h3>
                    <a
                      v-if="item.url && item.impact"
                      :href="item.url"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[30px] font-mono text-[11px] font-semibold text-[var(--accent-verify-text)] bg-[var(--accent-verify-soft)] border border-[var(--accent-verify)]/30 hover:border-[var(--accent-verify)] px-3 py-1.5 sm:py-1 rounded-full transition-colors"
                      :aria-label="`${c.verifyRoleAria} ${item.title}`"
                    >
                      <span>{{ item.impact }}</span>
                      <ExternalLink class="w-3 h-3 shrink-0" aria-hidden="true" />
                    </a>
                    <span
                      v-else-if="item.impact"
                      class="font-mono text-[11px] font-semibold text-[var(--accent-verify-text)] bg-[var(--accent-verify-soft)] border border-[var(--accent-verify)]/25 px-2.5 py-0.5 rounded-full"
                    >
                      {{ item.impact }}
                    </span>
                  </div>

                  <span class="font-semibold text-[var(--accent-primary-text)] text-sm sm:text-base">{{ item.role }}</span>
                  <p class="text-[var(--ink-muted)] mt-1 text-xs sm:text-sm leading-relaxed">{{ item.description }}</p>

                  <div v-if="item.technologies?.length" class="flex flex-wrap gap-1.5 mt-3">
                    <span
                      v-for="tech in item.technologies"
                      :key="tech"
                      class="studio-tag text-[10px] sm:text-[11px]"
                    >
                      {{ tech }}
                    </span>
                  </div>
                </div>

                <div class="self-start shrink-0 order-first md:order-last">
                  <span class="inline-block font-mono text-xs font-semibold text-[var(--ink-primary)] bg-[var(--surface-panel)] border border-[var(--border-hairline)] px-3 py-1 rounded-full tabular-nums">
                    {{ item.period }}
                  </span>
                </div>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </div>

    <!-- Education & Certifications Ledger -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 pt-8 border-t border-[var(--border-hairline)]">
      <div v-if="profile.educationItems?.length" class="flex flex-col gap-4">
        <div class="flex items-center gap-2">
          <GraduationCap class="w-5 h-5 text-[var(--ink-muted)]" aria-hidden="true" />
          <h3 class="text-xl sm:text-2xl font-extrabold text-[var(--ink-primary)] tracking-tight">
            {{ c.educationTitle || profile.educationLabel }}
          </h3>
        </div>

        <ul class="border-y border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
          <li
            v-for="edu in profile.educationItems"
            :key="edu.institution"
            class="py-4 flex flex-col gap-2"
          >
            <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5 sm:gap-4">
              <h4 class="text-base sm:text-lg font-bold text-[var(--ink-primary)] leading-snug">{{ edu.institution }}</h4>
              <span class="font-mono text-xs font-medium text-[var(--ink-muted)] bg-[var(--surface-subtle)] border border-[var(--border-hairline)] px-2.5 py-0.5 rounded-full shrink-0 self-start tabular-nums">
                {{ edu.period }}
              </span>
            </div>
            <p class="text-[var(--accent-verify-text)] text-xs sm:text-sm font-semibold">{{ edu.degree }}</p>
            <p v-if="edu.details" class="text-[var(--ink-muted)] text-xs leading-relaxed">{{ edu.details }}</p>
          </li>
        </ul>
      </div>

      <div v-if="profile.certificationsItems?.length" class="flex flex-col gap-4">
        <div class="flex items-center gap-2">
          <Award class="w-5 h-5 text-[var(--ink-muted)]" aria-hidden="true" />
          <h3 class="text-xl sm:text-2xl font-extrabold text-[var(--ink-primary)] tracking-tight">
            {{ c.certificationsTitle || profile.certificationsLabel }}
          </h3>
        </div>

        <ul class="border-y border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
          <li
            v-for="cert in profile.certificationsItems"
            :key="cert.title"
            class="py-4 flex flex-col gap-2"
          >
            <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5 sm:gap-4">
              <h4 class="text-base sm:text-lg font-bold text-[var(--ink-primary)] leading-snug">{{ cert.title }}</h4>
              <span class="font-mono text-xs font-medium text-[var(--ink-muted)] bg-[var(--surface-subtle)] border border-[var(--border-hairline)] px-2.5 py-0.5 rounded-full shrink-0 self-start tabular-nums">
                {{ cert.period }}
              </span>
            </div>
            <p class="text-[var(--ink-muted)] text-xs sm:text-sm font-medium">{{ cert.issuer }}</p>
            <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span class="font-mono text-xs font-semibold text-[var(--accent-verify-text)]">{{ cert.status }}</span>
              <a
                v-if="cert.url"
                :href="cert.url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[30px] px-3 py-1.5 sm:px-2 sm:py-1 rounded-full sm:rounded-md font-mono text-xs font-semibold text-[var(--ink-primary)] underline decoration-[var(--border-strong)] hover:decoration-[var(--ink-primary)]"
              >
                <span>{{ c.verifyCredentialLabel }}</span>
                <ExternalLink class="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
