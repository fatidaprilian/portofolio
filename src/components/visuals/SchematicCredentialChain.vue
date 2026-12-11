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
        badge: 'POLYGON + IPFS',
        step1: 'Issuer (JWT)',
        step2: 'Polygon Hash',
        step3: 'Employer Verify',
        sub2: '+ IPFS Storage',
        footer: 'Direct On-Chain Authenticity'
      }
    : {
        badge: 'POLYGON + IPFS',
        step1: 'Institusi (JWT)',
        step2: 'Hash Polygon',
        step3: 'Cek Mandiri',
        sub2: '+ Berkas IPFS',
        footer: 'Verifikasi Keaslian On-Chain'
      }
)
</script>

<template>
  <div ref="hostRef" class="w-full h-full bg-[var(--surface-subtle)] flex flex-col justify-between p-4 sm:p-5 select-none">
    <div class="flex items-center justify-between gap-2">
      <span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded border border-[var(--comic-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)]">
        {{ labels.badge }}
      </span>
      <span class="font-mono text-[10px] font-bold text-[var(--brand-coral-text)]">
        {{ labels.footer }}
      </span>
    </div>

    <svg
      viewBox="0 0 400 156"
      class="w-full h-auto my-auto"
      role="img"
      :aria-label="labels.footer"
    >
      <line x1="74" y1="78" x2="326" y2="78" stroke="var(--comic-border)" stroke-width="2" stroke-opacity="0.25" />
      <line
        x1="74"
        y1="78"
        x2="326"
        y2="78"
        stroke="var(--brand-coral)"
        stroke-width="2.5"
        stroke-dasharray="8 10"
        :class="['chain-pulse', { 'is-paused': !isVisible }]"
      />

      <!-- Node 1 -->
      <rect x="14" y="52" width="104" height="52" rx="8" fill="var(--surface-panel)" stroke="var(--comic-border)" stroke-width="1.5" />
      <text x="66" y="82" text-anchor="middle" class="fill-[var(--ink-primary)] font-mono text-[10px] font-bold">{{ labels.step1 }}</text>

      <!-- Node 2 -->
      <rect x="146" y="40" width="108" height="76" rx="8" fill="var(--brand-sun)" stroke="var(--comic-border)" stroke-width="1.5" />
      <text x="200" y="73" text-anchor="middle" class="fill-[var(--ink-on-sun)] font-mono text-[11px] font-black">{{ labels.step2 }}</text>
      <text x="200" y="93" text-anchor="middle" class="fill-[var(--ink-on-sun)] font-mono text-[9px] font-bold">{{ labels.sub2 }}</text>

      <!-- Node 3 -->
      <rect x="282" y="52" width="104" height="52" rx="8" fill="var(--brand-mint)" stroke="var(--comic-border)" stroke-width="1.5" />
      <text x="334" y="82" text-anchor="middle" class="fill-[var(--ink-on-mint)] font-mono text-[10px] font-black">{{ labels.step3 }}</text>
    </svg>
  </div>
</template>

<style scoped>
.chain-pulse {
  animation: chain-flow 1.8s linear infinite;
}
.chain-pulse.is-paused {
  animation-play-state: paused;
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
}
</style>
