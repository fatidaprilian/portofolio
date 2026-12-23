<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, X } from 'lucide-vue-next'
import ProjectVisual from '../visuals/ProjectVisual.vue'

const props = defineProps({
  activeProject: { type: Object, required: true },
  c: { type: Object, required: true },
  lang: { type: String, default: 'id' },
  canNavigate: { type: Boolean, default: true }
})

const emit = defineEmits(['close', 'navigate'])
const panelRef = ref(null)
const scrollBodyRef = ref(null)
const closeBtnRef = ref(null)
const readProgress = ref(0)

let previousFocus = null

const onBodyScroll = () => {
  const el = scrollBodyRef.value
  if (!el) return
  const max = el.scrollHeight - el.clientHeight
  readProgress.value = max > 0 ? Math.min(1, Math.max(0, el.scrollTop / max)) : 0
}

const getFocusableElements = () => {
  if (!panelRef.value) return []
  return Array.from(
    panelRef.value.querySelectorAll(
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  )
}

const handleKeyDown = (e) => {
  if (e.key === 'Escape') {
    e.preventDefault()
    emit('close')
    return
  }

  if (props.canNavigate && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
    const tag = document.activeElement?.tagName
    if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
      e.preventDefault()
      emit('navigate', e.key === 'ArrowRight' ? 1 : -1)
      return
    }
  }

  if (e.key === 'Tab') {
    const focusables = getFocusableElements()
    if (!focusables.length) return
    const first = focusables[0]
    const last = focusables[focusables.length - 1]

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }
}

watch(
  () => props.activeProject?.id,
  async () => {
    readProgress.value = 0
    await nextTick()
    if (scrollBodyRef.value) scrollBodyRef.value.scrollTop = 0
  }
)

onMounted(async () => {
  previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
  window.addEventListener('keydown', handleKeyDown)
  await nextTick()
  closeBtnRef.value?.focus()
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
  if (previousFocus && typeof previousFocus.focus === 'function') {
    previousFocus.focus()
  }
})
</script>

<template>
  <div
    class="fixed inset-0 z-[200] flex items-end sm:items-stretch justify-end bg-black/55 backdrop-blur-sm"
    @click="emit('close')"
    role="dialog"
    aria-modal="true"
    aria-labelledby="drawer-title"
  >
    <div
      ref="panelRef"
      class="spec-drawer-panel w-full sm:max-w-[660px] h-[92dvh] sm:h-dvh rounded-t-2xl sm:rounded-none bg-[var(--surface-panel)] sm:border-l border-t sm:border-t-0 border-[var(--border-hairline)] flex flex-col shadow-[var(--shadow-float)] overflow-hidden"
      @click.stop
    >
      <div class="sm:hidden flex justify-center pt-2.5 pb-1 bg-[var(--canvas-bg)] shrink-0" aria-hidden="true">
        <span class="w-10 h-1 rounded-full bg-[var(--border-strong)]" />
      </div>

      <div class="relative flex justify-between items-start gap-4 px-4 py-3.5 sm:p-6 md:p-8 border-b border-[var(--border-hairline)] bg-[var(--canvas-bg)] shrink-0">
        <div class="min-w-0">
          <h2 id="drawer-title" class="text-lg sm:text-2xl md:text-3xl font-extrabold tracking-tight leading-tight text-[var(--ink-primary)]">
            {{ activeProject.title }}
          </h2>
        </div>

        <div class="flex items-center gap-2 shrink-0">
          <button
            v-if="canNavigate"
            type="button"
            class="hidden sm:flex min-w-[44px] min-h-[44px] rounded-full border border-[var(--border-hairline)] bg-[var(--surface-panel)] text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition-colors items-center justify-center"
            :aria-label="c.drawerPrev"
            @click="emit('navigate', -1)"
          >
            <ArrowLeft class="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            v-if="canNavigate"
            type="button"
            class="hidden sm:flex min-w-[44px] min-h-[44px] rounded-full border border-[var(--border-hairline)] bg-[var(--surface-panel)] text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition-colors items-center justify-center"
            :aria-label="c.drawerNext"
            @click="emit('navigate', 1)"
          >
            <ArrowRight class="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            ref="closeBtnRef"
            type="button"
            class="min-w-[44px] min-h-[44px] rounded-full border border-[var(--border-strong)] bg-[var(--surface-panel)] text-[var(--ink-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--ink-on-accent)] hover:border-transparent transition-colors flex items-center justify-center shrink-0"
            @click="emit('close')"
            :aria-label="c.drawerCloseAria"
          >
            <X class="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <!-- Internal Reading Progress Hairline -->
        <div
          aria-hidden="true"
          class="absolute left-0 right-0 bottom-0 h-[2px] bg-[var(--accent-primary)] origin-left will-change-transform"
          :style="{ transform: `scaleX(${readProgress})` }"
        />
      </div>

      <div
        ref="scrollBodyRef"
        data-lenis-prevent
        :class="[
          'flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 md:p-8 flex flex-col gap-5 sm:gap-6',
          { 'pb-[calc(1.5rem+env(safe-area-inset-bottom))]': !canNavigate }
        ]"
        @scroll="onBodyScroll"
      >
        <Transition name="project-swap" mode="out-in">
          <div :key="activeProject.id" class="flex flex-col gap-5 sm:gap-6">
            <div
              :class="[
                'w-full rounded-[12px] overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-subtle)] flex items-center justify-center relative',
                activeProject.screenshot ? 'aspect-video' : 'min-h-[215px] sm:aspect-video'
              ]"
            >
              <ProjectVisual :project="activeProject" :lang="lang" />
            </div>

            <dl class="grid grid-cols-1 min-[400px]:grid-cols-3 gap-3 sm:gap-4 border-b border-[var(--border-hairline)] pb-4 sm:pb-5">
              <div class="flex flex-col gap-0.5">
                <dt class="font-mono text-xs font-medium text-[var(--ink-muted)]">{{ c.drawerYear }}</dt>
                <dd class="text-sm font-bold tabular-nums text-[var(--ink-primary)]">{{ activeProject.year }}</dd>
              </div>
              <div class="flex flex-col gap-0.5 min-[400px]:col-span-2">
                <dt class="font-mono text-xs font-medium text-[var(--ink-muted)]">{{ c.drawerRole }}</dt>
                <dd class="text-sm font-bold text-[var(--accent-verify-text)]">{{ activeProject.role }}</dd>
              </div>
            </dl>

            <div v-if="activeProject.tags?.length" class="flex flex-wrap gap-1.5">
              <span
                v-for="tag in activeProject.tags"
                :key="tag"
                class="studio-tag text-xs"
              >
                {{ tag }}
              </span>
            </div>

            <!-- Numeric Benchmark Strip (when present) -->
            <dl
              v-if="activeProject.flagshipMetrics?.length"
              class="grid grid-cols-3 border-y border-[var(--border-hairline)] divide-x divide-[var(--border-hairline)] py-3"
            >
              <div
                v-for="metric in activeProject.flagshipMetrics"
                :key="metric.label"
                class="px-3 first:pl-0 last:pr-0"
              >
                <dt class="font-mono text-[11px] text-[var(--ink-muted)]">{{ metric.label }}</dt>
                <dd class="mt-0.5 text-base sm:text-lg font-bold font-mono tabular-nums text-[var(--ink-primary)]">
                  {{ metric.value }}
                </dd>
              </div>
            </dl>

            <!-- Case Study Steps -->
            <div v-if="activeProject.caseStudy" class="flex flex-col gap-3">
              <h3 class="font-mono text-xs font-semibold text-[var(--ink-muted)]">
                {{ c.drawerCaseStudyTitle }}
              </h3>
              <ol class="border-y border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
                <li v-if="activeProject.caseStudy.constraint" class="py-4 flex flex-col gap-1.5">
                  <span class="font-mono text-xs font-semibold text-[var(--accent-primary-text)]">
                    {{ c.drawerConstraint }}
                  </span>
                  <p class="text-[var(--ink-muted)] text-sm sm:text-base leading-relaxed">
                    {{ activeProject.caseStudy.constraint }}
                  </p>
                </li>

                <li v-if="activeProject.caseStudy.decision" class="py-4 flex flex-col gap-1.5">
                  <span class="font-mono text-xs font-semibold text-[var(--ink-primary)]">
                    {{ c.drawerDecision }}
                  </span>
                  <p class="text-[var(--ink-muted)] text-sm sm:text-base leading-relaxed">
                    {{ activeProject.caseStudy.decision }}
                  </p>
                </li>

                <li v-if="activeProject.caseStudy.outcome" class="py-4 flex flex-col gap-1.5">
                  <span class="font-mono text-xs font-semibold text-[var(--accent-verify-text)]">
                    {{ c.drawerOutcome }}
                  </span>
                  <p class="text-[var(--ink-muted)] text-sm sm:text-base leading-relaxed">
                    {{ activeProject.caseStudy.outcome }}
                  </p>
                </li>
              </ol>
            </div>

            <!-- Fallback Key Highlights only when no structured Case Study exists -->
            <div v-else-if="activeProject.keyPoints?.length" class="flex flex-col gap-2.5">
              <h3 class="font-mono text-xs font-semibold text-[var(--ink-muted)]">
                {{ c.drawerKeyPointsTitle }}
              </h3>
              <ul class="space-y-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)]/55 p-4">
                <li
                  v-for="point in activeProject.keyPoints"
                  :key="point"
                  class="flex items-start gap-2.5 text-sm text-[var(--ink-primary)] leading-relaxed"
                >
                  <CheckCircle2 class="w-4 h-4 text-[var(--accent-verify-text)] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{{ point }}</span>
                </li>
              </ul>
            </div>

            <div class="mt-2 flex flex-col sm:flex-row gap-3 pt-2">
              <a
                v-if="activeProject.liveUrl"
                :href="activeProject.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-studio-primary flex-1 py-3 min-h-[44px] text-center"
              >
                <span>{{ c.drawerLiveSite }}</span>
                <ArrowUpRight class="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                v-if="activeProject.link && activeProject.link !== activeProject.liveUrl"
                :href="activeProject.link"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-studio-secondary flex-1 py-3 min-h-[44px] text-center"
              >
                <span>{{ c.drawerViewSource }}</span>
                <ArrowUpRight class="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Transition>
      </div>

      <!-- Sticky Mobile Bottom Project Navigation -->
      <div
        v-if="canNavigate"
        class="sm:hidden shrink-0 border-t border-[var(--border-hairline)] bg-[var(--canvas-bg)] px-4 pt-2.5 pb-[calc(0.65rem+env(safe-area-inset-bottom))] grid grid-cols-2 gap-2.5"
      >
        <button
          type="button"
          class="min-h-[44px] px-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-panel)] text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          :aria-label="c.drawerPrev"
          @click="emit('navigate', -1)"
        >
          <ArrowLeft class="w-4 h-4 shrink-0" aria-hidden="true" />
          <span class="truncate">{{ c.drawerPrev }}</span>
        </button>
        <button
          type="button"
          class="min-h-[44px] px-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-panel)] text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          :aria-label="c.drawerNext"
          @click="emit('navigate', 1)"
        >
          <span class="truncate">{{ c.drawerNext }}</span>
          <ArrowRight class="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.project-swap-enter-active,
.project-swap-leave-active {
  transition: opacity 0.18s ease, transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}
.project-swap-enter-from {
  opacity: 0;
  transform: translate3d(0, 8px, 0);
}
.project-swap-leave-to {
  opacity: 0;
  transform: translate3d(0, -6px, 0);
}

@media (prefers-reduced-motion: reduce) {
  .project-swap-enter-from,
  .project-swap-leave-to {
    transform: none;
  }
}
</style>
