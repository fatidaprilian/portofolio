<script setup>
import { computed } from 'vue'

const props = defineProps({
  lang: { type: String, default: 'id' },
  compact: { type: Boolean, default: false }
})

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
  <div class="w-full h-full bg-[var(--surface-subtle)] flex flex-col justify-between p-4 sm:p-5 select-none">
    <div class="flex items-center justify-between gap-2">
      <span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded border border-[var(--comic-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)]">
        {{ labels.badge }}
      </span>
      <span v-if="!compact" class="font-mono text-[10px] font-bold text-[var(--brand-mint-text)]">
        {{ labels.metric }}
      </span>
    </div>

    <svg
      viewBox="0 0 400 148"
      class="w-full h-auto max-h-[145px]"
      role="img"
      :aria-label="labels.shaped"
    >
      <!-- Congested path -->
      <text x="12" y="22" class="fill-[var(--ink-muted)] font-mono text-[10px] font-bold">{{ labels.congested }}</text>
      <line x1="12" y1="38" x2="388" y2="38" stroke="var(--comic-border)" stroke-opacity="0.25" stroke-width="2" />
      <rect x="28" y="30" width="24" height="16" rx="4" fill="var(--brand-coral)" stroke="var(--comic-border)" stroke-width="1.5" />
      <rect x="56" y="30" width="28" height="16" rx="4" fill="var(--brand-coral)" stroke="var(--comic-border)" stroke-width="1.5" />
      <rect x="88" y="30" width="22" height="16" rx="4" fill="var(--brand-sun)" stroke="var(--comic-border)" stroke-width="1.5" />
      <rect x="114" y="30" width="32" height="16" rx="4" fill="var(--brand-coral)" stroke="var(--comic-border)" stroke-width="1.5" />
      <rect x="310" y="26" width="66" height="24" rx="6" fill="var(--surface-panel)" stroke="var(--comic-border)" stroke-width="1.5" />
      <text x="343" y="42" text-anchor="middle" class="fill-[var(--brand-coral-text)] font-mono text-[10px] font-bold">DROP</text>

      <!-- Aura SQM shaped stream -->
      <text x="12" y="92" class="fill-[var(--ink-primary)] font-mono text-[10px] font-bold">{{ labels.shaped }}</text>
      <line x1="12" y1="114" x2="388" y2="114" stroke="var(--comic-border)" stroke-opacity="0.28" stroke-width="2" />
      <line
        x1="12"
        y1="114"
        x2="388"
        y2="114"
        stroke="var(--brand-mint)"
        stroke-width="3"
        stroke-dasharray="14 14"
        class="sqm-stream"
      />
      <rect x="155" y="98" width="90" height="32" rx="8" fill="var(--brand-mint)" stroke="var(--comic-border)" stroke-width="1.5" />
      <text x="200" y="118" text-anchor="middle" class="fill-[var(--ink-on-mint)] font-mono text-[11px] font-black">tc · fq_codel</text>
    </svg>
  </div>
</template>

<style scoped>
.sqm-stream {
  animation: sqm-flow 1.4s linear infinite;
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
