<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { GraduationCap, Award, ExternalLink } from 'lucide-vue-next'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps({
  c: { type: Object, required: true },
  profile: { type: Object, required: true }
})

const sectionRef = ref(null)
const activeItemIndex = ref(0)
let mm = null

const timelineYears = computed(() => {
  const items = props.profile?.timelineItems || []
  return items.map((item) => {
    const match = String(item.period || '').match(/\b(20\d{2})\b/)
    return match ? match[1] : '2026'
  })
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

    items.forEach((item, idx) => {
      const node = item.querySelector('[data-timeline-node]')
      const cardBody = item.querySelector('[data-timeline-content]')

      if (cardBody) {
        gsap.from(cardBody, {
          y: 20,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: item,
            start: 'top 84%',
            once: true
          }
        })
      }

      ScrollTrigger.create({
        trigger: item,
        start: 'top 58%',
        end: 'bottom 58%',
        onEnter: () => {
          activeItemIndex.value = idx
          if (node) node.setAttribute('data-active', 'true')
        },
        onEnterBack: () => {
          activeItemIndex.value = idx
          if (node) node.setAttribute('data-active', 'true')
        },
        onLeaveBack: () => {
          if (idx > 0) activeItemIndex.value = idx - 1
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
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-16">
      <!-- Sticky Left Editorial Column with Rolling-Year Odometer -->
      <div class="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-5">
        <div class="flex items-baseline gap-3">
          <span class="fraunces-accent text-2xl sm:text-3xl text-[var(--brand-coral-text)]" aria-hidden="true">05</span>
          <h2 id="experience-heading" class="display-section">{{ c.experienceTitle }}</h2>
        </div>

        <div
          v-if="timelineYears.length"
          class="hidden lg:flex flex-col gap-1 border-t border-[var(--comic-border)]/25 pt-5"
          aria-hidden="true"
        >
          <span class="font-mono text-xs font-bold text-[var(--ink-muted)]">
            {{ c.experienceActiveYearLabel }}
          </span>
          <div class="h-16 overflow-hidden">
            <div
              class="transition-transform duration-300 ease-out will-change-transform"
              :style="{ transform: `translate3d(0, -${activeItemIndex * 64}px, 0)` }"
            >
              <div
                v-for="(yr, idx) in timelineYears"
                :key="`${idx}-${yr}`"
                class="h-16 flex items-center fraunces-accent text-5xl font-bold tabular-nums text-[var(--ink-primary)] leading-none"
              >
                {{ yr }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Connected Vertical Timeline -->
      <div class="lg:col-span-8">
        <ol data-timeline-list class="relative pl-8 sm:pl-10 space-y-10">
          <div class="timeline-spine-track" aria-hidden="true">
            <div data-timeline-fill class="timeline-spine-fill" />
          </div>

          <li
            v-for="item in profile.timelineItems"
            :key="`${item.period}-${item.title}`"
            data-timeline-item
            class="relative pb-8 border-b border-[var(--comic-border)]/20 last:border-b-0 last:pb-0"
          >
            <span
              data-timeline-node
              data-active="false"
              aria-hidden="true"
              class="absolute -left-8 sm:-left-10 top-1.5 w-4 h-4 rounded-full border-2 border-[var(--comic-border)] bg-[var(--surface-panel)] data-[active=true]:bg-[var(--brand-coral)] data-[active=true]:scale-110 transition-[transform,background-color] duration-200"
            />

            <div data-timeline-content class="flex flex-col md:flex-row md:items-start justify-between gap-4 sm:gap-6">
              <div class="flex flex-col gap-2 max-w-2xl">
                <div class="flex flex-wrap items-center gap-3">
                  <h3 class="text-xl sm:text-2xl font-black text-[var(--ink-primary)] tracking-tight">{{ item.title }}</h3>
                  <a
                    v-if="item.url && item.impact"
                    :href="item.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[var(--ink-on-mint)] bg-[var(--brand-mint)] hover:bg-[var(--brand-sun)] border border-[var(--comic-border)] px-2.5 py-0.5 rounded shadow-[1px_1px_0px_var(--shadow-ink)] transition-colors"
                    :data-cursor="c.cursorOpenLink"
                    :aria-label="`${c.verifyRoleAria} ${item.title}`"
                  >
                    <span>{{ item.impact }}</span>
                    <ExternalLink class="w-3 h-3" aria-hidden="true" />
                  </a>
                  <span
                    v-else-if="item.impact"
                    class="font-mono text-[11px] font-bold text-[var(--ink-on-mint)] bg-[var(--brand-mint)] border border-[var(--comic-border)] px-2.5 py-0.5 rounded shadow-[1px_1px_0px_var(--shadow-ink)]"
                  >
                    {{ item.impact }}
                  </span>
                </div>

                <span class="font-bold text-[var(--brand-coral-text)] text-sm sm:text-base">{{ item.role }}</span>
                <p class="text-[var(--ink-muted)] mt-1 text-xs sm:text-sm leading-relaxed">{{ item.description }}</p>

                <div v-if="item.technologies?.length" class="flex flex-wrap gap-1.5 mt-3">
                  <span
                    v-for="tech in item.technologies"
                    :key="tech"
                    class="comic-tag text-[10px] sm:text-[11px]"
                  >
                    {{ tech }}
                  </span>
                </div>
              </div>

              <div class="self-start shrink-0 order-first md:order-last">
                <span class="inline-block font-mono text-xs font-bold text-[var(--ink-on-sun)] bg-[var(--brand-sun)] border border-[var(--comic-border)] px-3 py-1.5 rounded-lg shadow-[1px_1px_0px_var(--shadow-ink)]">
                  {{ item.period }}
                </span>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </div>

    <!-- Education & Certifications Ledger -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 pt-8 border-t border-[var(--comic-border)]/25">
      <div v-if="profile.educationItems?.length" class="flex flex-col gap-4">
        <div class="flex items-center gap-2">
          <GraduationCap class="w-5 h-5 text-[var(--brand-coral)]" aria-hidden="true" />
          <h3 class="text-xl sm:text-2xl font-black text-[var(--ink-primary)] tracking-tight">
            {{ c.educationTitle || profile.educationLabel }}
          </h3>
        </div>

        <ul class="border-y border-[var(--comic-border)] divide-y divide-[var(--comic-border)]/20">
          <li
            v-for="edu in profile.educationItems"
            :key="edu.institution"
            class="py-4 flex flex-col gap-2"
          >
            <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5 sm:gap-4">
              <h4 class="text-base sm:text-lg font-black text-[var(--ink-primary)] leading-snug">{{ edu.institution }}</h4>
              <span class="font-mono text-xs font-bold text-[var(--ink-muted)] bg-[var(--surface-subtle)] border border-[var(--comic-border)] px-2.5 py-0.5 rounded shrink-0 self-start">
                {{ edu.period }}
              </span>
            </div>
            <p class="text-[var(--brand-mint-text)] text-xs sm:text-sm font-bold">{{ edu.degree }}</p>
            <p v-if="edu.details" class="text-[var(--ink-muted)] text-xs leading-relaxed">{{ edu.details }}</p>
          </li>
        </ul>
      </div>

      <div v-if="profile.certificationsItems?.length" class="flex flex-col gap-4">
        <div class="flex items-center gap-2">
          <Award class="w-5 h-5 text-[var(--brand-sun)]" aria-hidden="true" />
          <h3 class="text-xl sm:text-2xl font-black text-[var(--ink-primary)] tracking-tight">
            {{ c.certificationsTitle || profile.certificationsLabel }}
          </h3>
        </div>

        <ul class="border-y border-[var(--comic-border)] divide-y divide-[var(--comic-border)]/20">
          <li
            v-for="cert in profile.certificationsItems"
            :key="cert.title"
            class="py-4 flex flex-col gap-2"
          >
            <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5 sm:gap-4">
              <h4 class="text-base sm:text-lg font-black text-[var(--ink-primary)] leading-snug">{{ cert.title }}</h4>
              <span class="font-mono text-xs font-bold text-[var(--ink-muted)] bg-[var(--surface-subtle)] border border-[var(--comic-border)] px-2.5 py-0.5 rounded shrink-0 self-start">
                {{ cert.period }}
              </span>
            </div>
            <p class="text-[var(--ink-muted)] text-xs sm:text-sm font-medium">{{ cert.issuer }}</p>
            <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span class="font-mono text-xs font-bold text-[var(--brand-mint-text)]">{{ cert.status }}</span>
              <a
                v-if="cert.url"
                :href="cert.url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 font-mono text-xs font-bold text-[var(--brand-coral-text)] hover:underline"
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
