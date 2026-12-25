<script setup>
import { computed, ref } from 'vue'
import { useElementVisibility } from '@vueuse/core'

const props = defineProps({
  lang: { type: String, default: 'id' },
  compact: { type: Boolean, default: false },
  interactive: { type: Boolean, default: true }
})

const hostRef = ref(null)
const isVisible = useElementVisibility(hostRef)
const mode = ref('shaped') // 'shaped' | 'raw'

const labels = computed(() =>
  props.lang === 'en'
    ? {
        badge: 'LINUX TC + GO DAEMON',
        toggleRaw: 'Raw Queue',
        toggleShaped: 'Aura SQM',
        congestedTitle: 'Unshaped Queue · Bufferbloat Spike',
        shapedTitle: 'Aura SQM · Deterministic Pacing',
        metric: 'Low Router CPU Overhead'
      }
    : {
        badge: 'LINUX TC + DAEMON GO',
        toggleRaw: 'Antrean Mentah',
        toggleShaped: 'Aura SQM',
        congestedTitle: 'Antrean Mentah · Lonjakan Bufferbloat',
        shapedTitle: 'Aura SQM · Aliran Teratur',
        metric: 'Beban CPU Router Minimal'
      }
)
</script>

<template>
  <div
    ref="hostRef"
    class="w-full h-full bg-[var(--surface-subtle)] flex flex-col justify-between p-3 sm:p-5 gap-2.5 select-none"
  >
    <!-- Header Strip Outside SVG -->
    <div class="flex flex-wrap items-center justify-between gap-2">
      <span class="font-mono text-[10px] font-semibold px-2.5 py-0.5 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-panel)] text-[var(--ink-primary)]">
        {{ labels.badge }}
      </span>

      <div
        v-if="interactive && !compact"
        class="inline-flex items-center p-0.5 rounded-full bg-[var(--surface-panel)] border border-[var(--border-hairline)]"
        role="group"
        :aria-label="labels.badge"
        @click.stop
      >
        <button
          type="button"
          :aria-pressed="mode === 'raw'"
          :class="[
            'min-h-[36px] sm:min-h-[32px] px-2.5 py-1 rounded-full font-mono text-[11px] sm:text-[10px] font-semibold transition-colors',
            mode === 'raw'
              ? 'bg-[var(--accent-primary)] text-[var(--ink-on-accent)]'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
          ]"
          @click.stop="mode = 'raw'"
        >
          {{ labels.toggleRaw }}
        </button>
        <button
          type="button"
          :aria-pressed="mode === 'shaped'"
          :class="[
            'min-h-[36px] sm:min-h-[32px] px-2.5 py-1 rounded-full font-mono text-[11px] sm:text-[10px] font-semibold transition-colors',
            mode === 'shaped'
              ? 'bg-[var(--accent-verify)] text-[var(--ink-on-verify)]'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
          ]"
          @click.stop="mode = 'shaped'"
        >
          {{ labels.toggleShaped }}
        </button>
      </div>

      <span v-else-if="!compact" class="font-mono text-[10px] font-semibold text-[var(--accent-verify-text)]">
        {{ labels.metric }}
      </span>
    </div>

    <svg
      viewBox="0 0 400 156"
      class="w-full h-auto my-auto"
      role="img"
      :aria-label="mode === 'raw' ? labels.congestedTitle : labels.shapedTitle"
    >
      <!-- Raw Queue Lane -->
      <g class="sqm-lane" :opacity="mode === 'raw' ? 1 : 0.32">
        <text x="12" y="24" class="fill-[var(--ink-muted)] font-mono text-[10px] font-semibold">
          {{ labels.congestedTitle }}
        </text>
        <line x1="12" y1="44" x2="388" y2="44" stroke="var(--border-strong)" stroke-width="1.5" />
        <rect x="24" y="35" width="26" height="18" rx="4" fill="var(--accent-primary)" />
        <rect x="54" y="35" width="32" height="18" rx="4" fill="var(--accent-primary)" />
        <rect x="90" y="35" width="24" height="18" rx="4" fill="var(--accent-warn)" />
        <rect x="118" y="35" width="36" height="18" rx="4" fill="var(--accent-primary)" />
        <line
          x1="162"
          y1="44"
          x2="306"
          y2="44"
          stroke="var(--accent-primary)"
          stroke-width="2"
          stroke-dasharray="5 7"
          :class="['sqm-stream-fast', { 'is-paused': !isVisible || mode !== 'raw' }]"
        />
        <rect x="312" y="32" width="68" height="24" rx="6" fill="var(--surface-panel)" stroke="var(--accent-primary)" stroke-width="1.5" />
        <text x="346" y="48" text-anchor="middle" class="fill-[var(--accent-primary-text)] font-mono text-[10px] font-bold">DROP</text>
      </g>

      <!-- Aura SQM Shaped Lane -->
      <g class="sqm-lane" :opacity="mode === 'shaped' ? 1 : 0.35">
        <text x="12" y="98" class="fill-[var(--ink-primary)] font-mono text-[10px] font-semibold">
          {{ labels.shapedTitle }}
        </text>
        <line x1="12" y1="122" x2="388" y2="122" stroke="var(--border-strong)" stroke-width="1.5" />
        <line
          x1="12"
          y1="122"
          x2="388"
          y2="122"
          stroke="var(--accent-verify)"
          stroke-width="3"
          stroke-dasharray="14 14"
          :class="['sqm-stream', { 'is-paused': !isVisible || mode !== 'shaped' }]"
        />
        <rect x="150" y="106" width="100" height="32" rx="8" fill="var(--accent-verify)" />
        <text x="200" y="126" text-anchor="middle" class="fill-[var(--ink-on-verify)] font-mono text-[11px] font-bold">
          tc · fq_codel
        </text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.sqm-stream {
  animation: sqm-flow 1.35s linear infinite;
}
.sqm-stream-fast {
  animation: sqm-flow 0.85s linear infinite;
}
.sqm-stream.is-paused,
.sqm-stream-fast.is-paused {
  animation-play-state: paused;
}
.sqm-lane {
  transition: opacity 220ms ease;
}

@keyframes sqm-flow {
  from {
    stroke-dashoffset: 56;
  }
  to {
    stroke-dashoffset: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sqm-stream,
  .sqm-stream-fast {
    animation: none;
  }
  .sqm-lane {
    transition: none;
  }
}
</style>
