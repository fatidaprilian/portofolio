<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { ArrowUp } from 'lucide-vue-next'
import { bindMagnetic } from '../../composables/useMagnetic'

defineProps({
  c: { type: Object, required: true },
  currentYear: { type: Number, required: true }
})

const emit = defineEmits(['scrollToTop'])
const topBtnRef = ref(null)

let cleanupMagnetic = null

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
    <div class="max-w-[1220px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm font-bold text-[var(--ink-muted)]">

      <div class="flex items-center gap-2 text-center sm:text-left">
        <span class="font-black text-base text-[var(--ink-primary)] tracking-tight">
          FARID EKA<span class="text-[var(--brand-coral-text)] font-black">;</span>
        </span>
        <span class="text-[var(--comic-border)]" aria-hidden="true">•</span>
        <span class="text-[var(--ink-muted)]">{{ c.footerLeft }}</span>
      </div>

      <div class="flex items-center gap-4 text-center sm:text-right">
        <div class="font-mono text-xs hidden sm:block">
          <span>© {{ currentYear }} <strong class="text-[var(--ink-primary)]">Farid Eka Aprilian</strong></span>
        </div>

        <button
          ref="topBtnRef"
          type="button"
          class="btn-comic-secondary min-h-[44px] px-3.5 py-2 font-mono text-xs font-black"
          @click="emit('scrollToTop')"
          :aria-label="c.footerBackToTopAria"
        >
          <ArrowUp class="w-3.5 h-3.5" aria-hidden="true" />
          <span>{{ c.backToTop }}</span>
        </button>
      </div>

    </div>
  </footer>
</template>
