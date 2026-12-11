<script setup>
import { computed, ref } from 'vue'
import { useElementVisibility } from '@vueuse/core'

const props = defineProps({
  lang: { type: String, default: 'id' }
})

const hostRef = ref(null)
const isVisible = useElementVisibility(hostRef)

const labels = computed(() =>
  props.lang === 'en'
    ? {
        badge: 'JTIIK SINTA 2',
        stage1: 'Hybrid LR–LSTM',
        stage2: 'DQN (5 Actions)',
        stage3: 'Symbolic Veto',
        rules: 'ATR · RSI · SMA',
        stats: '-9.3 ETH · -10.5 XRP Max Drawdown'
      }
    : {
        badge: 'JTIIK SINTA 2',
        stage1: 'Hybrid LR–LSTM',
        stage2: 'Agen DQN (5 Aksi)',
        stage3: 'Veto Simbolik',
        rules: 'ATR · RSI · SMA',
        stats: 'Drawdown -9,3 ETH · -10,5 XRP'
      }
)
</script>

<template>
  <div ref="hostRef" class="w-full h-full bg-[var(--surface-subtle)] flex flex-col justify-between p-4 sm:p-5 select-none">
    <div class="flex items-center justify-between gap-2">
      <span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded border border-[var(--comic-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)]">
        {{ labels.badge }}
      </span>
      <span class="font-mono text-[10px] font-bold text-[var(--brand-mint-text)]">
        {{ labels.stats }}
      </span>
    </div>

    <svg
      viewBox="0 0 400 156"
      class="w-full h-auto my-auto"
      role="img"
      :aria-label="labels.stats"
    >
      <line x1="70" y1="78" x2="330" y2="78" stroke="var(--comic-border)" stroke-width="2" stroke-opacity="0.3" />
      <line
        x1="70"
        y1="78"
        x2="330"
        y2="78"
        stroke="var(--brand-mint)"
        stroke-width="2.5"
        stroke-dasharray="7 9"
        :class="['neuro-flow', { 'is-paused': !isVisible }]"
      />

      <!-- Stage 1 -->
      <rect x="12" y="52" width="108" height="52" rx="8" fill="var(--surface-panel)" stroke="var(--comic-border)" stroke-width="1.5" />
      <text x="66" y="82" text-anchor="middle" class="fill-[var(--ink-primary)] font-mono text-[10px] font-bold">{{ labels.stage1 }}</text>

      <!-- Stage 2 -->
      <rect x="142" y="52" width="112" height="52" rx="8" fill="var(--surface-panel)" stroke="var(--comic-border)" stroke-width="1.5" />
      <text x="198" y="82" text-anchor="middle" class="fill-[var(--ink-primary)] font-mono text-[10px] font-bold">{{ labels.stage2 }}</text>

      <!-- Stage 3 Veto -->
      <rect x="276" y="36" width="112" height="84" rx="8" fill="var(--brand-coral)" stroke="var(--comic-border)" stroke-width="1.5" />
      <text x="332" y="71" text-anchor="middle" class="fill-[var(--ink-on-coral)] font-mono text-[10px] font-black">{{ labels.stage3 }}</text>
      <text x="332" y="92" text-anchor="middle" class="fill-[var(--ink-on-coral)] font-mono text-[9px] font-bold">{{ labels.rules }}</text>
    </svg>
  </div>
</template>

<style scoped>
.neuro-flow {
  animation: neuro-flow 1.6s linear infinite;
}
.neuro-flow.is-paused {
  animation-play-state: paused;
}

@keyframes neuro-flow {
  from {
    stroke-dashoffset: 32;
  }
  to {
    stroke-dashoffset: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .neuro-flow {
    animation: none;
  }
}
</style>
