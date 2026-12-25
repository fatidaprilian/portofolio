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
const activeStep = ref(1) // 0 | 1 | 2

const labels = computed(() =>
  props.lang === 'en'
    ? {
        badge: 'POLYGON + IPFS',
        steps: ['Issuer', 'Polygon', 'Verify'],
        step1: 'Issuer (JWT)',
        step2: 'Polygon Hash',
        step3: 'Employer Verify',
        sub2: '+ IPFS Storage',
        notes: [
          'Institution signs & issues credential payload via JWT.',
          'Credential hash anchored on Polygon with file stored on IPFS.',
          'Employers verify authenticity directly on-chain.'
        ]
      }
    : {
        badge: 'POLYGON + IPFS',
        steps: ['Institusi', 'Polygon', 'Verifikasi'],
        step1: 'Institusi (JWT)',
        step2: 'Hash Polygon',
        step3: 'Cek Mandiri',
        sub2: '+ Berkas IPFS',
        notes: [
          'Institusi menandatangani dan menerbitkan kredensial via JWT.',
          'Hash tercatat di jaringan Polygon dan berkas disimpan di IPFS.',
          'Pemberi kerja memverifikasi keaslian sertifikat langsung on-chain.'
        ]
      }
)

const selectStep = (idx) => {
  if (!props.interactive) return
  activeStep.value = idx
}
</script>

<template>
  <div
    ref="hostRef"
    class="w-full h-full bg-[var(--surface-subtle)] flex flex-col justify-between p-3 sm:p-5 gap-2.5 select-none"
  >
    <!-- Header Strip & Accessible HTML Controls Outside SVG -->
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
          v-for="(stepLabel, idx) in labels.steps"
          :key="stepLabel"
          type="button"
          :aria-pressed="activeStep === idx"
          :class="[
            'min-h-[36px] sm:min-h-[32px] px-2.5 py-1 rounded-full font-mono text-[11px] sm:text-[10px] font-semibold transition-colors',
            activeStep === idx
              ? (idx === 2 ? 'bg-[var(--accent-verify)] text-[var(--ink-on-verify)]' : 'bg-[var(--ink-primary)] text-[var(--ink-inverse)]')
              : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
          ]"
          @click.stop="selectStep(idx)"
        >
          {{ stepLabel }}
        </button>
      </div>
    </div>

    <svg
      viewBox="0 0 400 156"
      class="w-full h-auto my-auto"
      role="img"
      :aria-label="labels.notes[activeStep]"
    >
      <line x1="74" y1="78" x2="326" y2="78" stroke="var(--border-strong)" stroke-width="1.5" />
      <line
        x1="74"
        y1="78"
        x2="326"
        y2="78"
        stroke="var(--ink-primary)"
        stroke-width="2"
        stroke-dasharray="8 10"
        :class="['chain-pulse', { 'is-paused': !isVisible }]"
      />

      <!-- Node 1 -->
      <rect
        x="14"
        y="52"
        width="104"
        height="52"
        rx="10"
        class="chain-node"
        :fill="activeStep === 0 ? 'var(--ink-primary)' : 'var(--surface-panel)'"
        :stroke="activeStep === 0 ? 'var(--ink-primary)' : 'var(--border-strong)'"
        stroke-width="1.5"
      />
      <text
        x="66"
        y="82"
        text-anchor="middle"
        :class="['chain-label', activeStep === 0 ? 'fill-[var(--ink-inverse)] font-mono text-[10px] font-bold' : 'fill-[var(--ink-primary)] font-mono text-[10px] font-semibold']"
      >
        {{ labels.step1 }}
      </text>

      <!-- Node 2 -->
      <rect
        x="146"
        y="40"
        width="108"
        height="76"
        rx="10"
        class="chain-node"
        :fill="activeStep === 1 ? 'var(--ink-primary)' : 'var(--surface-panel)'"
        :stroke="activeStep === 1 ? 'var(--ink-primary)' : 'var(--border-strong)'"
        stroke-width="1.5"
      />
      <text
        x="200"
        y="73"
        text-anchor="middle"
        :class="['chain-label', activeStep === 1 ? 'fill-[var(--ink-inverse)] font-mono text-[11px] font-bold' : 'fill-[var(--ink-primary)] font-mono text-[11px] font-bold']"
      >
        {{ labels.step2 }}
      </text>
      <text
        x="200"
        y="93"
        text-anchor="middle"
        :class="['chain-label', activeStep === 1 ? 'fill-[var(--ink-inverse)] font-mono text-[9px] font-medium' : 'fill-[var(--ink-muted)] font-mono text-[9px] font-medium']"
      >
        {{ labels.sub2 }}
      </text>

      <!-- Node 3 -->
      <rect
        x="282"
        y="52"
        width="104"
        height="52"
        rx="10"
        class="chain-node"
        :fill="activeStep === 2 ? 'var(--accent-verify)' : 'var(--surface-panel)'"
        :stroke="activeStep === 2 ? 'var(--accent-verify)' : 'var(--border-strong)'"
        stroke-width="1.5"
      />
      <text
        x="334"
        y="82"
        text-anchor="middle"
        :class="['chain-label', activeStep === 2 ? 'fill-[var(--ink-on-verify)] font-mono text-[10px] font-bold' : 'fill-[var(--ink-primary)] font-mono text-[10px] font-semibold']"
      >
        {{ labels.step3 }}
      </text>
    </svg>

    <p
      v-if="!compact"
      class="font-mono text-[11px] leading-snug text-[var(--ink-muted)] truncate"
    >
      {{ labels.notes[activeStep] }}
    </p>
  </div>
</template>

<style scoped>
.chain-pulse {
  animation: chain-flow 1.8s linear infinite;
}
.chain-pulse.is-paused {
  animation-play-state: paused;
}
.chain-node {
  transition: fill 220ms ease, stroke 220ms ease;
}
.chain-label {
  transition: fill 220ms ease;
}

@keyframes chain-flow {
  from {
    stroke-dashoffset: 36;
  }
  to {
    stroke-dashoffset: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .chain-pulse {
    animation: none;
  }
  .chain-node,
  .chain-label {
    transition: none;
  }
}
</style>
