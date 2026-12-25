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
const scenario = ref('veto') // 'veto' | 'pass'

const labels = computed(() =>
  props.lang === 'en'
    ? {
        badge: 'JTIIK SINTA 2',
        togglePass: 'Normal Signal',
        toggleVeto: 'Test Risk Veto',
        stage1: 'Hybrid LR–LSTM',
        stage2: 'DQN (5 Actions)',
        stage3Veto: 'VETO ACTIVE',
        stage3Pass: 'ORDER PASSED',
        rules: 'ATR · RSI · SMA',
        stats: '-9.3 ETH · -10.5 XRP Max Drawdown'
      }
    : {
        badge: 'JTIIK SINTA 2',
        togglePass: 'Sinyal Normal',
        toggleVeto: 'Uji Veto Risiko',
        stage1: 'Hybrid LR–LSTM',
        stage2: 'Agen DQN (5 Aksi)',
        stage3Veto: 'VETO AKTIF',
        stage3Pass: 'AKSI LOLOS',
        rules: 'ATR · RSI · SMA',
        stats: 'Drawdown -9,3 ETH · -10,5 XRP'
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
          :aria-pressed="scenario === 'pass'"
          :class="[
            'min-h-[36px] sm:min-h-[32px] px-2.5 py-1 rounded-full font-mono text-[11px] sm:text-[10px] font-semibold transition-colors',
            scenario === 'pass'
              ? 'bg-[var(--accent-verify)] text-[var(--ink-on-verify)]'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
          ]"
          @click.stop="scenario = 'pass'"
        >
          {{ labels.togglePass }}
        </button>
        <button
          type="button"
          :aria-pressed="scenario === 'veto'"
          :class="[
            'min-h-[36px] sm:min-h-[32px] px-2.5 py-1 rounded-full font-mono text-[11px] sm:text-[10px] font-semibold transition-colors',
            scenario === 'veto'
              ? 'bg-[var(--accent-primary)] text-[var(--ink-on-accent)]'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
          ]"
          @click.stop="scenario = 'veto'"
        >
          {{ labels.toggleVeto }}
        </button>
      </div>

      <span v-else class="font-mono text-[10px] font-semibold text-[var(--accent-verify-text)]">
        {{ labels.stats }}
      </span>
    </div>

    <svg
      viewBox="0 0 400 156"
      class="w-full h-auto my-auto"
      role="img"
      :aria-label="labels.stats"
    >
      <line x1="70" y1="78" x2="330" y2="78" stroke="var(--border-strong)" stroke-width="1.5" />
      <line
        x1="70"
        y1="78"
        x2="330"
        y2="78"
        :stroke="scenario === 'veto' ? 'var(--accent-primary)' : 'var(--accent-verify)'"
        stroke-width="2.5"
        stroke-dasharray="7 9"
        :class="['neuro-flow', 'neuro-smooth', { 'is-paused': !isVisible }]"
      />

      <!-- Stage 1 -->
      <rect x="12" y="52" width="108" height="52" rx="10" fill="var(--surface-panel)" stroke="var(--border-strong)" stroke-width="1.5" />
      <text x="66" y="82" text-anchor="middle" class="fill-[var(--ink-primary)] font-mono text-[10px] font-semibold">{{ labels.stage1 }}</text>

      <!-- Stage 2 -->
      <rect x="142" y="52" width="112" height="52" rx="10" fill="var(--surface-panel)" stroke="var(--border-strong)" stroke-width="1.5" />
      <text x="198" y="82" text-anchor="middle" class="fill-[var(--ink-primary)] font-mono text-[10px] font-semibold">{{ labels.stage2 }}</text>

      <!-- Stage 3 Veto Gate -->
      <rect
        x="276"
        y="36"
        width="112"
        height="84"
        rx="10"
        class="neuro-smooth"
        :fill="scenario === 'veto' ? 'var(--accent-primary)' : 'var(--accent-verify)'"
      />
      <text
        x="332"
        y="71"
        text-anchor="middle"
        :class="['neuro-smooth', scenario === 'veto' ? 'fill-[var(--ink-on-accent)] font-mono text-[10px] font-bold' : 'fill-[var(--ink-on-verify)] font-mono text-[10px] font-bold']"
      >
        {{ scenario === 'veto' ? labels.stage3Veto : labels.stage3Pass }}
      </text>
      <text
        x="332"
        y="92"
        text-anchor="middle"
        :class="['neuro-smooth', scenario === 'veto' ? 'fill-[var(--ink-on-accent)] font-mono text-[9px] font-medium' : 'fill-[var(--ink-on-verify)] font-mono text-[9px] font-medium']"
      >
        {{ labels.rules }}
      </text>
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
.neuro-smooth {
  transition: fill 220ms ease, stroke 220ms ease;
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
  .neuro-smooth {
    transition: none;
  }
}
</style>
