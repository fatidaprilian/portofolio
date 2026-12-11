<script setup>
import { computed, ref } from 'vue'
import { useElementVisibility } from '@vueuse/core'

const props = defineProps({
  lang: { type: String, default: 'id' },
  compact: { type: Boolean, default: false }
})

const hostRef = ref(null)
const isVisible = useElementVisibility(hostRef)

const labels = computed(() =>
  props.lang === 'en'
    ? {
        badge: 'LINUX TC + GO DAEMON',
        congested: 'Raw Queue · Bufferbloat Spike',
        shaped: 'Aura SQM · Deterministic Flow',
        metric: 'Low Router CPU Overhead'
      }
    : {
        badge: 'LINUX TC + DAEMON GO',
        congested: 'Antrean Mentah · Lonjakan Bufferbloat',
        shaped: 'Aura SQM · Aliran Deterministik',
        metric: 'Beban CPU Router Minimal'
      }
)
</script>

<template>
  <div ref="hostRef" class="w-full h-full bg-[var(--surface-subtle)] flex flex-col justify-between p-4 sm:p-5 select-none">
    <div class="flex items-center justify-between gap-2">
      <span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded border border-[var(--comic-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)]">
        {{ labels.badge }}
      </span>
      <span v-if="!compact" class="font-mono text-[10px] font-bold text-[var(--brand-mint-text)]">
        {{ labels.metric }}
      </span>
    </div>

    <svg
      viewBox="0 0 400 156"
      class="w-full h-auto my-auto"
      role="img"
      :aria-label="labels.shaped"
    >
      <!-- Congested path -->
      <text x="12" y="24" class="fill-[var(--ink-muted)] font-mono text-[10px] font-bold">{{ labels.congested }}</text>
      <line x1="12" y1="44" x2="388" y2="44" stroke="var(--comic-border)" stroke-opacity="0.25" stroke-width="2" />
      <rect x="28" y="36" width="24" height="16" rx="4" fill="var(--brand-coral)" stroke="var(--comic-border)" stroke-width="1.5" />
      <rect x="56" y="36" width="28" height="16" rx="4" fill="var(--brand-coral)" stroke="var(--comic-border)" stroke-width="1.5" />
      <rect x="88" y="36" width="22" height="16" rx="4" fill="var(--brand-sun)" stroke="var(--comic-border)" stroke-width="1.5" />
      <rect x="114" y="36" width="32" height="16" rx="4" fill="var(--brand-coral)" stroke="var(--comic-border)" stroke-width="1.5" />
      <rect x="310" y="32" width="66" height="24" rx="5" fill="var(--surface-panel)" stroke="var(--comic-border)" stroke-width="1.5" />
      <text x="343" y="48" text-anchor="middle" class="fill-[var(--brand-coral-text)] font-mono text-[10px] font-bold">DROP</text>

      <!-- Aura SQM shaped stream -->
      <text x="12" y="98" class="fill-[var(--ink-primary)] font-mono text-[10px] font-bold">{{ labels.shaped }}</text>
      <line x1="12" y1="122" x2="388" y2="122" stroke="var(--comic-border)" stroke-opacity="0.28" stroke-width="2" />
      <line
        x1="12"
        y1="122"
        x2="388"
        y2="122"
        stroke="var(--brand-mint)"
        stroke-width="3"
        stroke-dasharray="14 14"
        :class="['sqm-stream', { 'is-paused': !isVisible }]"
      />
      <rect x="155" y="106" width="90" height="32" rx="6" fill="var(--brand-mint)" stroke="var(--comic-border)" stroke-width="1.5" />
      <text x="200" y="126" text-anchor="middle" class="fill-[var(--ink-on-mint)] font-mono text-[11px] font-black">tc · fq_codel</text>
    </svg>
  </div>
</template>

<style scoped>
.sqm-stream {
  animation: sqm-flow 1.4s linear infinite;
}
.sqm-stream.is-paused {
  animation-play-state: paused;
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
  .sqm-stream {
    animation: none;
  }
}
</style>
