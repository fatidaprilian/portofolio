<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { ArrowUp, CheckCircle2 } from 'lucide-vue-next'
import { bindMagnetic } from '../../composables/useMagnetic'
import { spawnInkBurst } from '../../composables/useInkBurst'
import { useTactileSound } from '../../composables/useTactileSound'

defineProps({
  c: { type: Object, required: true },
  currentYear: { type: Number, required: true }
})

const emit = defineEmits(['scrollToTop'])
const topBtnRef = ref(null)
const { playClick } = useTactileSound()

let cleanupMagnetic = null

const onTopClick = (event) => {
  spawnInkBurst(event)
  playClick()
  emit('scrollToTop')
}

onMounted(() => {
  if (topBtnRef.value) {
    cleanupMagnetic = bindMagnetic(topBtnRef.value, { strength: 0.25, maxOffset: 6 })
  }
})

onUnmounted(() => {
  if (cleanupMagnetic) cleanupMagnetic()
})
</script>

<template>
  <footer class="border-t-2 border-[var(--comic-border)] bg-[var(--surface-panel)] py-6 px-6 md:px-12 relative z-10" role="contentinfo">
    <div class="max-w-[1220px] mx-auto flex flex-col lg:flex-row justify-between items-center gap-5 text-xs sm:text-sm font-bold text-[var(--ink-muted)]">

      <div class="flex items-center gap-2 text-center lg:text-left">
        <span class="font-black text-base text-[var(--ink-primary)] tracking-tight">
          FARID EKA<span class="text-[var(--brand-coral)] font-black">;</span>
        </span>
        <span class="text-[var(--comic-border)]" aria-hidden="true">•</span>
        <span class="text-[var(--ink-muted)]">{{ c.footerLeft }}</span>
      </div>

      <div class="flex items-center justify-center">
        <a
          href="https://internship.flyrank.ai/verify?id=FR-D1-FBE8F-0F92A&amp;first_name=Farid"
          target="_blank"
          rel="noopener noreferrer"
          class="flyrank-badge"
          :data-cursor="c.cursorOpenLink"
          :aria-label="c.footerBadgeAria"
        >
          <svg width="38" height="38" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" class="shrink-0">
            <rect width="96" height="96" rx="22" fill="#051F21" />
            <path d="M28.2354 74.2202V67.9039C29.6419 68.4369 31.3724 68.7055 33.4311 68.7055C35.3235 68.7055 36.8153 68.2396 37.8979 67.3079C38.9805 66.3762 39.9566 64.8695 40.8218 62.792L42.6887 58.3139L29.8976 29.2879C35.0038 29.2879 39.6028 32.3307 41.5294 36.9893L47.0746 50.3985L56.0126 28.6038C57.9221 23.9452 62.5168 20.894 67.6187 20.894L50.0795 63.5936C48.4556 67.5933 46.5205 70.5102 44.2743 72.3484C42.0281 74.1867 39.1169 75.1058 35.5451 75.1058C32.6212 75.1058 30.1875 74.812 28.2354 74.2244V74.2202Z" fill="#54E399" />
          </svg>
          <span class="flex flex-col gap-0.5 min-w-0">
            <span class="font-mono text-[10px] font-bold text-[var(--ink-muted)]">
              {{ c.footerBadgeTitle }}
            </span>
            <span class="text-sm font-bold text-[var(--ink-primary)] whitespace-nowrap">
              {{ c.footerBadgeSub }}
            </span>
            <span class="font-mono text-[11px] font-semibold text-[var(--brand-mint-text)]">
              FR-D1-FBE8F-0F92A
            </span>
          </span>
          <span class="flyrank-badge-pill">
            <CheckCircle2 class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{{ c.footerBadgeVerify }}</span>
          </span>
        </a>
      </div>

      <div class="flex items-center gap-4 text-center lg:text-right">
        <div class="font-mono text-xs hidden sm:block">
          <span>© {{ currentYear }} <strong class="text-[var(--ink-primary)]">Farid Eka Aprilian</strong></span>
        </div>

        <button
          ref="topBtnRef"
          type="button"
          class="btn-comic-secondary min-h-[44px] sm:min-h-[38px] px-3.5 py-1.5 font-mono text-xs font-black"
          @click="onTopClick"
          :aria-label="c.footerBackToTopAria"
        >
          <ArrowUp class="w-3.5 h-3.5" aria-hidden="true" />
          <span>{{ c.backToTop }}</span>
        </button>
      </div>

    </div>
  </footer>
</template>
