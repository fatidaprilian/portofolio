<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { X, ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-vue-next'
import ProjectVisual from '../visuals/ProjectVisual.vue'
import { spawnInkBurst } from '../../composables/useInkBurst'
import { useTactileSound } from '../../composables/useTactileSound'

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
const { playClick } = useTactileSound()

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
    playClick()
    emit('close')
    return
  }

  if (props.canNavigate && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
    const tag = document.activeElement?.tagName
    if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
      e.preventDefault()
      playClick()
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
  () => props.activeProject?.title,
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
    class="fixed inset-0 z-[200] flex justify-end bg-black/60"
    @click="emit('close')"
    role="dialog"
    aria-modal="true"
    aria-labelledby="drawer-title"
  >
    <div
      ref="panelRef"
      class="spec-drawer-panel w-full max-w-[640px] h-full bg-[var(--surface-panel)] border-l-2 border-[var(--comic-border)] flex flex-col shadow-comic-lg overflow-hidden"
      @click.stop
    >
      <div class="relative flex justify-between items-start gap-4 p-6 md:p-8 border-b-2 border-[var(--comic-border)] bg-[var(--canvas-bg)] shrink-0">
        <div class="min-w-0">
          <span class="font-mono text-xs font-bold text-[var(--brand-coral-text)]">
            {{ activeProject.plateCode }}
          </span>
          <h2 id="drawer-title" class="text-2xl sm:text-3xl font-black tracking-tight text-[var(--ink-primary)]">
            {{ activeProject.title }}
          </h2>
        </div>

        <div class="flex items-center gap-2 shrink-0">
          <button
            v-if="canNavigate"
            type="button"
            class="min-w-[40px] min-h-[40px] rounded-xl border border-[var(--comic-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition-colors flex items-center justify-center"
            :aria-label="c.drawerPrev"
            @click="spawnInkBurst($event); playClick(); emit('navigate', -1)"
          >
            <ArrowLeft class="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            v-if="canNavigate"
            type="button"
            class="min-w-[40px] min-h-[40px] rounded-xl border border-[var(--comic-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition-colors flex items-center justify-center"
            :aria-label="c.drawerNext"
            @click="spawnInkBurst($event); playClick(); emit('navigate', 1)"
          >
            <ArrowRight class="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            ref="closeBtnRef"
            type="button"
            class="min-w-[44px] min-h-[44px] rounded-xl border-2 border-[var(--comic-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)] hover:bg-[var(--brand-coral)] hover:text-[var(--ink-on-coral)] transition-colors flex items-center justify-center shadow-[1.5px_1.5px_0px_var(--shadow-ink)] shrink-0"
            @click="playClick(); emit('close')"
            :aria-label="c.drawerCloseAria"
          >
            <X class="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <!-- Internal Reading Progress Hairline -->
        <div
          aria-hidden="true"
          class="absolute left-0 right-0 bottom-0 h-[2.5px] bg-[var(--brand-coral)] origin-left will-change-transform"
          :style="{ transform: `scaleX(${readProgress})` }"
        />
      </div>

      <div
        ref="scrollBodyRef"
        data-lenis-prevent
        class="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col gap-6"
        @scroll="onBodyScroll"
      >
        <div class="w-full aspect-video rounded-xl overflow-hidden border-[1.5px] border-[var(--comic-border)] bg-[var(--surface-subtle)] flex items-center justify-center relative">
          <ProjectVisual :project="activeProject" :lang="lang" />
        </div>

        <dl class="grid grid-cols-3 gap-4 border-b border-[var(--comic-border)]/25 pb-5">
          <div class="flex flex-col gap-0.5">
            <dt class="font-mono text-xs font-bold text-[var(--ink-muted)]">{{ c.drawerYear }}</dt>
            <dd class="text-sm font-black tabular-nums text-[var(--ink-primary)]">{{ activeProject.year }}</dd>
          </div>
          <div class="flex flex-col gap-0.5 col-span-2">
            <dt class="font-mono text-xs font-bold text-[var(--ink-muted)]">{{ c.drawerRole }}</dt>
            <dd class="text-sm font-black text-[var(--brand-coral-text)]">{{ activeProject.role }}</dd>
          </div>
        </dl>

        <div v-if="activeProject.tags?.length" class="flex flex-wrap gap-1.5">
          <span
            v-for="tag in activeProject.tags"
            :key="tag"
            class="comic-tag text-xs"
          >
            {{ tag }}
          </span>
        </div>

        <div v-if="activeProject.caseStudy" class="flex flex-col gap-3">
          <h3 class="font-mono text-xs font-bold text-[var(--ink-muted)]">
            {{ c.drawerCaseStudyTitle }}
          </h3>
          <ol class="border-y border-[var(--comic-border)] divide-y divide-[var(--comic-border)]/20">
            <li v-if="activeProject.caseStudy.constraint" class="py-4 flex flex-col gap-1.5">
              <div class="flex items-center gap-2">
                <span class="fraunces-accent text-sm font-bold text-[var(--brand-coral-text)]">01</span>
                <span class="font-mono text-xs font-bold text-[var(--ink-primary)]">
                  {{ c.drawerConstraint }}
                </span>
              </div>
              <p class="text-[var(--ink-muted)] text-sm sm:text-base leading-relaxed">
                {{ activeProject.caseStudy.constraint }}
              </p>
            </li>

            <li v-if="activeProject.caseStudy.decision" class="py-4 flex flex-col gap-1.5">
              <div class="flex items-center gap-2">
                <span class="fraunces-accent text-sm font-bold text-[var(--brand-coral-text)]">02</span>
                <span class="font-mono text-xs font-bold text-[var(--ink-primary)]">
                  {{ c.drawerDecision }}
                </span>
              </div>
              <p class="text-[var(--ink-muted)] text-sm sm:text-base leading-relaxed">
                {{ activeProject.caseStudy.decision }}
              </p>
            </li>

            <li v-if="activeProject.caseStudy.outcome" class="py-4 flex flex-col gap-1.5">
              <div class="flex items-center gap-2">
                <span class="fraunces-accent text-sm font-bold text-[var(--brand-mint-text)]">03</span>
                <span class="font-mono text-xs font-bold text-[var(--ink-primary)]">
                  {{ c.drawerOutcome }}
                </span>
              </div>
              <p class="text-[var(--ink-muted)] text-sm sm:text-base leading-relaxed">
                {{ activeProject.caseStudy.outcome }}
              </p>
            </li>
          </ol>
        </div>

        <div class="mt-2 flex flex-col sm:flex-row gap-3 pt-2">
          <a
            v-if="activeProject.liveUrl"
            :href="activeProject.liveUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-comic-primary flex-1 py-3 min-h-[44px] text-center"
            @click="spawnInkBurst($event); playClick()"
          >
            <span>{{ c.drawerLiveSite }}</span>
            <ArrowUpRight class="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            v-if="activeProject.link && activeProject.link !== activeProject.liveUrl"
            :href="activeProject.link"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-comic-secondary flex-1 py-3 min-h-[44px] text-center"
            @click="spawnInkBurst($event); playClick()"
          >
            <span>{{ c.drawerViewSource }}</span>
            <ArrowUpRight class="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
