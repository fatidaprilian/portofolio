<script setup>
import { ArrowUpRight, Check, Copy, Terminal } from 'lucide-vue-next'
import ProjectVisual from '../visuals/ProjectVisual.vue'

defineProps({
  project: { type: Object, required: true },
  index: { type: Number, required: true },
  c: { type: Object, required: true },
  lang: { type: String, default: 'id' },
  wide: { type: Boolean, default: false },
  copiedId: { type: String, default: null }
})

const emit = defineEmits(['open', 'copyCmd'])
</script>

<template>
  <div
    :class="
      wide
        ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center'
        : 'flex flex-col justify-between h-full gap-4 sm:gap-5'
    "
  >
    <div :class="wide ? 'lg:col-span-6' : ''">
      <div v-if="!wide" class="flex items-center justify-between gap-2 mb-3">
        <span class="font-mono text-[11px] font-semibold text-[var(--ink-muted)] tabular-nums">
          {{ String(index + 1).padStart(2, '0') }} · {{ project.year }}
        </span>
        <button
          type="button"
          class="min-w-[44px] min-h-[44px] rounded-full border border-[var(--border-hairline)] bg-[var(--surface-panel)] hover:bg-[var(--ink-primary)] hover:text-[var(--ink-inverse)] hover:border-transparent flex items-center justify-center transition-colors"
          :aria-label="`${c.worksViewDetailsAria} ${project.title}`"
          @click="emit('open', project)"
        >
          <ArrowUpRight class="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <button
        v-if="project.screenshot"
        type="button"
        data-work-frame
        class="group w-full aspect-video rounded-[10px] overflow-hidden border border-[var(--border-hairline)] hover:border-[var(--border-strong)] bg-[var(--surface-subtle)] block cursor-pointer transition-colors"
        :aria-label="`${c.worksViewDetailsAria} ${project.title}`"
        @click="emit('open', project)"
      >
        <div class="w-full h-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
          <ProjectVisual :project="project" :lang="lang" imgAttr compact />
        </div>
      </button>
      <div
        v-else
        data-work-frame
        class="w-full min-h-[220px] sm:aspect-video rounded-[10px] overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-subtle)]"
      >
        <ProjectVisual :project="project" :lang="lang" />
      </div>
    </div>

    <div
      :class="
        wide
          ? 'lg:col-span-6 flex flex-col justify-center gap-5'
          : 'flex flex-col flex-1 justify-between gap-4'
      "
    >
      <div>
        <div v-if="wide" class="flex items-center justify-between gap-2 mb-3">
          <span class="font-mono text-[11px] font-semibold text-[var(--ink-muted)] tabular-nums">
            {{ String(index + 1).padStart(2, '0') }} · {{ project.year }}
          </span>
          <button
            type="button"
            class="min-w-[44px] min-h-[44px] rounded-full border border-[var(--border-hairline)] bg-[var(--surface-panel)] hover:bg-[var(--ink-primary)] hover:text-[var(--ink-inverse)] hover:border-transparent flex items-center justify-center transition-colors"
            :aria-label="`${c.worksViewDetailsAria} ${project.title}`"
            @click="emit('open', project)"
          >
            <ArrowUpRight class="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          class="text-left group block w-full"
          @click="emit('open', project)"
        >
          <h3 class="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--ink-primary)] group-hover:text-[var(--accent-primary-text)] transition-colors">
            {{ project.title }}
          </h3>
        </button>

        <p class="fraunces-accent text-sm text-[var(--ink-muted)] mt-0.5 mb-2.5">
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
          class="inline-flex items-center justify-between gap-2 w-full px-3 py-2 min-h-[44px] rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] hover:border-[var(--border-strong)] text-[var(--ink-primary)] font-mono text-[11px] font-semibold transition-colors"
          :aria-label="`${c.worksCopyCmdAria} ${project.installCmd}`"
          @click="emit('copyCmd', project.id, project.installCmd)"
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
</template>
