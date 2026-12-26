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
        badge: 'POLYGON AMOY + IPFS',
        meta: 'NestJS · Prisma · Web3Auth',
        aria: 'Digital credential verification architecture: Issuer JWT to Polygon Amoy and IPFS to direct verification',
        step1: 'Issuer (JWT)',
        sub1: 'signs payload',
        step2: 'Polygon + IPFS',
        sub2: 'Hash & NFT',
        step3: 'Direct Verify',
        sub3: 'on-chain check',
        note: 'Verifiers check certificate authenticity on-chain without contacting the issuer.'
      }
    : {
        badge: 'POLYGON AMOY + IPFS',
        meta: 'NestJS · Prisma · Web3Auth',
        aria: 'Arsitektur verifikasi kredensial digital: Institusi JWT ke Polygon Amoy dan IPFS ke cek mandiri',
        step1: 'Institusi (JWT)',
        sub1: 'tanda tangan',
        step2: 'Polygon + IPFS',
        sub2: 'Hash & NFT',
        step3: 'Cek Mandiri',
        sub3: 'verifikasi chain',
        note: 'Pemberi kerja memverifikasi keaslian sertifikat langsung di chain tanpa menghubungi penerbit.'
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
          id="cred-arrow"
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
      <line x1="120" y1="66" x2="140" y2="66" stroke="var(--border-strong)" stroke-width="1.5" marker-end="url(#cred-arrow)" />
      <line x1="258" y1="66" x2="278" y2="66" stroke="var(--border-strong)" stroke-width="1.5" marker-end="url(#cred-arrow)" />

      <!-- Node 1 -->
      <rect x="12" y="34" width="106" height="64" rx="10" fill="var(--surface-panel)" stroke="var(--border-strong)" stroke-width="1.25" />
      <text x="65" y="61" text-anchor="middle" class="fill-[var(--ink-primary)] font-mono text-[10px] font-bold">
        {{ labels.step1 }}
      </text>
      <text x="65" y="79" text-anchor="middle" class="fill-[var(--ink-muted)] font-mono text-[9px] font-medium">
        {{ labels.sub1 }}
      </text>

      <!-- Node 2 -->
      <rect x="142" y="28" width="116" height="76" rx="10" fill="var(--surface-panel)" stroke="var(--ink-primary)" stroke-width="1.5" />
      <text x="200" y="61" text-anchor="middle" class="fill-[var(--ink-primary)] font-mono text-[10.5px] font-bold">
        {{ labels.step2 }}
      </text>
      <text x="200" y="81" text-anchor="middle" class="fill-[var(--ink-muted)] font-mono text-[9.5px] font-medium">
        {{ labels.sub2 }}
      </text>

      <!-- Node 3 -->
      <rect x="280" y="34" width="108" height="64" rx="10" fill="var(--accent-verify)" />
      <text x="334" y="61" text-anchor="middle" class="fill-[var(--ink-on-verify)] font-mono text-[10px] font-bold">
        {{ labels.step3 }}
      </text>
      <text x="334" y="79" text-anchor="middle" class="fill-[var(--ink-on-verify)] font-mono text-[9px] font-medium">
        {{ labels.sub3 }}
      </text>
    </svg>

    <p v-if="!compact" class="font-mono text-[10.5px] leading-snug text-[var(--ink-muted)] truncate">
      {{ labels.note }}
    </p>
  </div>
</template>
