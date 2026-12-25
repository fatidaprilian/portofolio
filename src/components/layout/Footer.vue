<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { ArrowUp } from 'lucide-vue-next'
import { bindMagnetic } from '../../composables/useMagnetic'

defineProps({
  c: { type: Object, required: true },
  profile: { type: Object, default: () => ({}) },
  currentYear: { type: Number, required: true }
})

const emit = defineEmits(['scrollToTop'])
const topBtnRef = ref(null)

let cleanupMagnetic = null

onMounted(() => {
  if (topBtnRef.value) {
    cleanupMagnetic = bindMagnetic(topBtnRef.value, { strength: 0.22, maxOffset: 5 })
  }
})

onUnmounted(() => {
  if (cleanupMagnetic) cleanupMagnetic()
})
</script>

<template>
  <footer
    class="border-t border-[var(--border-hairline)] bg-[var(--surface-panel)] pt-7 pb-[calc(1.75rem+env(safe-area-inset-bottom))] px-5 sm:px-10 relative z-10"
    role="contentinfo"
  >
    <div class="max-w-[1220px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-5">
      <div class="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
        <span>© {{ currentYear }} <strong class="text-[var(--ink-primary)] font-semibold">Farid Eka Aprilian</strong></span>
      </div>

      <nav
        v-if="profile?.contactActions"
        :aria-label="c.footerLinksAria"
        class="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-[var(--ink-muted)]"
      >
        <a
          v-if="profile.contactActions.githubValue"
          :href="`https://${profile.contactActions.githubValue}`"
          target="_blank"
          rel="noopener noreferrer"
          class="min-h-[44px] sm:min-h-[32px] inline-flex items-center hover:text-[var(--ink-primary)] transition-colors"
        >
          GitHub
        </a>
        <a
          v-if="profile.contactActions.linkedinValue"
          :href="`https://${profile.contactActions.linkedinValue}`"
          target="_blank"
          rel="noopener noreferrer"
          class="min-h-[44px] sm:min-h-[32px] inline-flex items-center hover:text-[var(--ink-primary)] transition-colors"
        >
          LinkedIn
        </a>
        <a
          v-if="profile.contactActions.emailValue"
          :href="`mailto:${profile.contactActions.emailValue}`"
          class="min-h-[44px] sm:min-h-[32px] inline-flex items-center hover:text-[var(--ink-primary)] transition-colors"
        >
          Email
        </a>
      </nav>

      <button
        ref="topBtnRef"
        type="button"
        class="btn-studio-secondary min-h-[44px] sm:min-h-[38px] px-4 py-2 font-mono text-xs font-semibold"
        @click="emit('scrollToTop')"
        :aria-label="c.footerBackToTopAria"
      >
        <ArrowUp class="w-3.5 h-3.5" aria-hidden="true" />
        <span>{{ c.backToTop }}</span>
      </button>
    </div>
  </footer>
</template>
