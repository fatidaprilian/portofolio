<script setup>
import { computed } from 'vue'

const props = defineProps({
  lang: { type: String, default: 'id' },
  compact: { type: Boolean, default: false },
  interactive: { type: Boolean, default: true }
})

const labels = computed(() =>
  props.lang === 'en'
    ? {
        badge: 'GO SIMULATOR · PID LOOP',
        meta: 'aurasim · /metrics',
        aria: 'Aura SQM offline simulator pipeline: ICMP probe to EWMA filter to PID loop to in-memory shaper',
        steps: [
          { title: 'Probe ICMP', sub: 'scripted RTT' },
          { title: 'EWMA Filter', sub: 'outlier trim' },
          { title: 'PID Loop', sub: 'rate delta' },
          { title: 'Memory Shaper', sub: 'in-memory' }
        ],
        note: 'Target OpenWrt CAKE · In-memory shaper (hardware validation pending)'
      }
    : {
        badge: 'SIMULATOR GO · LOOP PID',
        meta: 'aurasim · /metrics',
        aria: 'Alur simulator offline Aura SQM: probe ICMP ke filter EWMA ke loop PID ke shaper in-memory',
        steps: [
          { title: 'Probe ICMP', sub: 'RTT simulasi' },
          { title: 'Filter EWMA', sub: 'buang outlier' },
          { title: 'Loop PID', sub: 'koreksi rate' },
          { title: 'Shaper Memori', sub: 'in-memory' }
        ],
        note: 'Target OpenWrt CAKE · Shaper in-memory (validasi hardware menyusul)'
      }
)
</script>

<template>
  <div class="w-full h-full bg-[var(--surface-subtle)] flex flex-col justify-between p-3.5 sm:p-5 gap-2.5 select-none">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <span class="font-mono text-[10px] font-semibold px-2.5 py-0.5 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-panel)] text-[var(--ink-primary)]">
        {{ labels.badge }}
      </span>
      <span v-if="!compact" class="font-mono text-[10px] font-medium text-[var(--ink-muted)]">
        {{ labels.meta }}
      </span>
    </div>

    <svg
      viewBox="0 0 400 132"
      class="w-full h-auto my-auto"
      role="img"
      :aria-label="labels.aria"
    >
      <defs>
        <marker
          id="aura-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--border-strong)" />
        </marker>
      </defs>

      <!-- Connectors -->
      <line x1="94" y1="66" x2="108" y2="66" stroke="var(--border-strong)" stroke-width="1.5" marker-end="url(#aura-arrow)" />
      <line x1="194" y1="66" x2="208" y2="66" stroke="var(--border-strong)" stroke-width="1.5" marker-end="url(#aura-arrow)" />
      <line x1="294" y1="66" x2="308" y2="66" stroke="var(--border-strong)" stroke-width="1.5" marker-end="url(#aura-arrow)" />

      <!-- Node 1 -->
      <rect x="8" y="34" width="84" height="64" rx="10" fill="var(--surface-panel)" stroke="var(--border-strong)" stroke-width="1.25" />
      <text x="50" y="61" text-anchor="middle" class="fill-[var(--ink-primary)] font-mono text-[10px] font-bold">
        {{ labels.steps[0].title }}
      </text>
      <text x="50" y="79" text-anchor="middle" class="fill-[var(--ink-muted)] font-mono text-[9px] font-medium">
        {{ labels.steps[0].sub }}
      </text>

      <!-- Node 2 -->
      <rect x="110" y="34" width="84" height="64" rx="10" fill="var(--surface-panel)" stroke="var(--border-strong)" stroke-width="1.25" />
      <text x="152" y="61" text-anchor="middle" class="fill-[var(--ink-primary)] font-mono text-[10px] font-bold">
        {{ labels.steps[1].title }}
      </text>
      <text x="152" y="79" text-anchor="middle" class="fill-[var(--ink-muted)] font-mono text-[9px] font-medium">
        {{ labels.steps[1].sub }}
      </text>

      <!-- Node 3 -->
      <rect x="210" y="34" width="84" height="64" rx="10" fill="var(--surface-panel)" stroke="var(--border-strong)" stroke-width="1.25" />
      <text x="252" y="61" text-anchor="middle" class="fill-[var(--ink-primary)] font-mono text-[10px] font-bold">
        {{ labels.steps[2].title }}
      </text>
      <text x="252" y="79" text-anchor="middle" class="fill-[var(--ink-muted)] font-mono text-[9px] font-medium">
        {{ labels.steps[2].sub }}
      </text>

      <!-- Node 4 -->
      <rect x="310" y="34" width="82" height="64" rx="10" fill="var(--accent-verify)" />
      <text x="351" y="61" text-anchor="middle" class="fill-[var(--ink-on-verify)] font-mono text-[9.5px] font-bold">
        {{ labels.steps[3].title }}
      </text>
      <text x="351" y="79" text-anchor="middle" class="fill-[var(--ink-on-verify)] font-mono text-[9px] font-medium">
        {{ labels.steps[3].sub }}
      </text>
    </svg>

    <p v-if="!compact" class="font-mono text-[10.5px] leading-snug text-[var(--ink-muted)] truncate">
      {{ labels.note }}
    </p>
  </div>
</template>
