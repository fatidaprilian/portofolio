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
        badge: 'JTIIK SINTA 2',
        meta: '444 Vetoes · Unseen Test Data',
        aria: 'Neuro-symbolic trading architecture: Hybrid LR-LSTM to 5-action DQN to symbolic veto layer',
        stage1: 'Hybrid LR–LSTM',
        sub1: 'price forecast',
        stage2: 'DQN (5 Actions)',
        sub2: 'buy/sell/hold',
        stage3: 'Symbolic Veto',
        rules: 'ATR · RSI · SMA',
        stats: [
          { asset: 'ETH', value: '-9.3 pp', sub: 'vs. DQN' },
          { asset: 'XRP', value: '-10.5 pp', sub: 'vs. DQN' },
          { asset: 'BTC', value: '-32.8% vs -30.5%', sub: 'no gain' }
        ]
      }
    : {
        badge: 'JTIIK SINTA 2',
        meta: '444 Veto · Data Uji Tak Terlihat',
        aria: 'Arsitektur trading neuro-simbolik: Hybrid LR-LSTM ke DQN 5 aksi ke lapisan veto simbolik',
        stage1: 'Hybrid LR–LSTM',
        sub1: 'prediksi harga',
        stage2: 'DQN (5 Aksi)',
        sub2: 'beli/jual/hold',
        stage3: 'Symbolic Veto',
        rules: 'ATR · RSI · SMA',
        stats: [
          { asset: 'ETH', value: '-9.3 pp', sub: 'vs. DQN' },
          { asset: 'XRP', value: '-10.5 pp', sub: 'vs. DQN' },
          { asset: 'BTC', value: '-32.8% vs -30.5%', sub: 'belum membaik' }
        ]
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
      viewBox="0 0 400 92"
      class="w-full h-auto my-auto"
      role="img"
      :aria-label="labels.aria"
    >
      <defs>
        <marker
          id="neuro-arrow"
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
      <line x1="122" y1="46" x2="138" y2="46" stroke="var(--border-strong)" stroke-width="1.5" marker-end="url(#neuro-arrow)" />
      <line x1="256" y1="46" x2="272" y2="46" stroke="var(--border-strong)" stroke-width="1.5" marker-end="url(#neuro-arrow)" />

      <!-- Stage 1 -->
      <rect x="8" y="16" width="112" height="60" rx="10" fill="var(--surface-panel)" stroke="var(--border-strong)" stroke-width="1.25" />
      <text x="64" y="42" text-anchor="middle" class="fill-[var(--ink-primary)] font-mono text-[10px] font-bold">
        {{ labels.stage1 }}
      </text>
      <text x="64" y="59" text-anchor="middle" class="fill-[var(--ink-muted)] font-mono text-[9px] font-medium">
        {{ labels.sub1 }}
      </text>

      <!-- Stage 2 -->
      <rect x="140" y="16" width="114" height="60" rx="10" fill="var(--surface-panel)" stroke="var(--border-strong)" stroke-width="1.25" />
      <text x="197" y="42" text-anchor="middle" class="fill-[var(--ink-primary)] font-mono text-[10px] font-bold">
        {{ labels.stage2 }}
      </text>
      <text x="197" y="59" text-anchor="middle" class="fill-[var(--ink-muted)] font-mono text-[9px] font-medium">
        {{ labels.sub2 }}
      </text>

      <!-- Stage 3 -->
      <rect x="274" y="12" width="118" height="68" rx="10" fill="var(--accent-primary)" />
      <text x="333" y="41" text-anchor="middle" class="fill-[var(--ink-on-accent)] font-mono text-[10px] font-bold">
        {{ labels.stage3 }}
      </text>
      <text x="333" y="59" text-anchor="middle" class="fill-[var(--ink-on-accent)] font-mono text-[9px] font-medium">
        {{ labels.rules }}
      </text>
    </svg>

    <dl class="grid grid-cols-3 border-t border-[var(--border-hairline)] pt-2.5 gap-2">
      <div v-for="stat in labels.stats" :key="stat.asset" class="min-w-0">
        <dt class="font-mono text-[10px] font-semibold text-[var(--ink-muted)] leading-tight">
          {{ stat.asset }} · {{ stat.sub }}
        </dt>
        <dd class="font-mono text-[11px] sm:text-xs font-bold tabular-nums text-[var(--ink-primary)] mt-0.5 truncate">
          {{ stat.value }}
        </dd>
      </div>
    </dl>
  </div>
</template>
