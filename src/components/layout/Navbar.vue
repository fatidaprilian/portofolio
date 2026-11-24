<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { Menu, Search, X } from 'lucide-vue-next'

defineProps({
  c: { type: Object, required: true },
  themePref: { type: String, required: true },
  lang: { type: String, required: true },
  activeSection: { type: String, required: true },
  scrollProgress: { type: Number, default: 0 },
  isScrolled: { type: Boolean, default: false }
})

const emit = defineEmits(['goToSection', 'applyTheme', 'toggleLang', 'openCmdPalette'])
const mobileMenuOpen = ref(false)

const navigateTo = (id) => {
  mobileMenuOpen.value = false
  emit('goToSection', id)
}

const onKeyDown = (e) => {
  if (e.key === 'Escape' && mobileMenuOpen.value) {
    mobileMenuOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
})
</script>

<template>
  <header class="top-nav" :data-scrolled="isScrolled" role="banner">
    <div class="flex items-center gap-3 sm:gap-5">
      <button
        type="button"
        class="font-black text-lg sm:text-xl tracking-tight text-[var(--ink-primary)] flex items-center gap-0.5 min-h-[44px]"
        @click="navigateTo('home')"
        :aria-label="c.brandHomeAria"
      >
        <span>FARID EKA</span><span class="text-[var(--brand-coral)] font-black text-2xl leading-none">;</span>
      </button>

      <button
        type="button"
        class="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 min-h-[38px] rounded-xl bg-[var(--surface-panel)] hover:bg-[var(--surface-subtle)] border border-[var(--comic-border)] shadow-[1.5px_1.5px_0px_var(--shadow-ink)] text-xs text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors"
        @click="emit('openCmdPalette')"
        :aria-label="c.openCmdPaletteAria"
      >
        <Search class="w-3.5 h-3.5 text-[var(--brand-coral)]" aria-hidden="true" />
        <span class="font-bold text-[var(--ink-primary)]">{{ c.cmdBadge }}</span>
        <kbd class="font-mono text-[10px] font-bold bg-[var(--canvas-bg)] border border-[var(--comic-border)] px-1.5 py-0.5 rounded text-[var(--ink-muted)]">⌘K</kbd>
      </button>
    </div>

    <nav class="hidden lg:flex items-center gap-7" :aria-label="c.navAriaLabel">
      <button
        type="button"
        :class="['nav-link', { 'is-active': activeSection === 'home' }]"
        @click="navigateTo('home')"
      >
        {{ c.homeLabel }}
      </button>
      <button
        type="button"
        :class="['nav-link', { 'is-active': activeSection === 'about' }]"
        @click="navigateTo('about')"
      >
        {{ c.aboutLabel }}
      </button>
      <button
        type="button"
        :class="['nav-link', { 'is-active': activeSection === 'works' }]"
        @click="navigateTo('works')"
      >
        {{ c.worksLabel }}
      </button>
      <button
        type="button"
        :class="['nav-link', { 'is-active': activeSection === 'skills' }]"
        @click="navigateTo('skills')"
      >
        {{ c.skillsLabel }}
      </button>
      <button
        type="button"
        :class="['nav-link', { 'is-active': activeSection === 'experience' }]"
        @click="navigateTo('experience')"
      >
        {{ c.experienceLabel }}
      </button>
    </nav>

    <div class="flex items-center gap-2 sm:gap-3">
      <button
        type="button"
        class="sm:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-[var(--surface-panel)] border border-[var(--comic-border)] shadow-[1.5px_1.5px_0px_var(--shadow-ink)] text-[var(--ink-primary)]"
        @click="emit('openCmdPalette')"
        :aria-label="c.openCmdPaletteAria"
      >
        <Search class="w-4 h-4 text-[var(--brand-coral)]" aria-hidden="true" />
      </button>

      <!-- Theme Switcher (Desktop & Tablet) -->
      <div class="hidden md:flex bg-[var(--surface-panel)] border border-[var(--comic-border)] rounded-xl p-1 gap-1 shadow-[1.5px_1.5px_0px_var(--shadow-ink)]">
        <button
          type="button"
          :class="[
            'px-2.5 py-1 rounded-lg text-xs font-bold transition-colors',
            themePref === 'auto'
              ? 'bg-[var(--brand-sun)] text-[var(--ink-on-sun)] border border-[var(--comic-border)] shadow-[1px_1px_0px_var(--shadow-ink)]'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
          ]"
          @click="emit('applyTheme', 'auto')"
        >
          {{ c.themeLabels.auto }}
        </button>
        <button
          type="button"
          :class="[
            'px-2.5 py-1 rounded-lg text-xs font-bold transition-colors',
            themePref === 'light'
              ? 'bg-[var(--brand-coral)] text-[var(--ink-on-coral)] border border-[var(--comic-border)] shadow-[1px_1px_0px_var(--shadow-ink)]'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
          ]"
          @click="emit('applyTheme', 'light')"
        >
          {{ c.themeLabels.light }}
        </button>
        <button
          type="button"
          :class="[
            'px-2.5 py-1 rounded-lg text-xs font-bold transition-colors',
            themePref === 'dark'
              ? 'bg-[var(--brand-mint)] text-[var(--ink-on-mint)] border border-[var(--comic-border)] shadow-[1px_1px_0px_var(--shadow-ink)]'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
          ]"
          @click="emit('applyTheme', 'dark')"
        >
          {{ c.themeLabels.dark }}
        </button>
      </div>

      <button
        type="button"
        class="hidden sm:inline-flex btn-comic-primary text-xs sm:text-sm py-2 px-4 min-h-[40px]"
        @click="navigateTo('contact')"
      >
        {{ c.contactLabel }}
      </button>

      <button
        type="button"
        class="font-mono text-xs font-black min-h-[44px] min-w-[44px] sm:min-h-[38px] sm:min-w-[40px] px-2.5 py-1.5 rounded-lg border border-[var(--comic-border)] bg-[var(--surface-panel)] hover:bg-[var(--surface-subtle)] shadow-[1.5px_1.5px_0px_var(--shadow-ink)] text-[var(--ink-primary)] transition-colors"
        @click="emit('toggleLang')"
        :aria-label="c.switchLangAria"
      >
        {{ lang === 'id' ? 'EN' : 'ID' }}
      </button>

      <button
        type="button"
        class="lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-[var(--comic-border)] bg-[var(--surface-panel)] hover:bg-[var(--surface-subtle)] shadow-[1.5px_1.5px_0px_var(--shadow-ink)] text-[var(--ink-primary)] transition-colors"
        @click="mobileMenuOpen = !mobileMenuOpen"
        :aria-expanded="mobileMenuOpen"
        :aria-label="mobileMenuOpen ? c.navCloseMenu : c.navOpenMenu"
      >
        <X v-if="mobileMenuOpen" class="w-5 h-5" aria-hidden="true" />
        <Menu v-else class="w-5 h-5" aria-hidden="true" />
      </button>
    </div>

    <!-- GPU Scroll Progress Indicator -->
    <div
      aria-hidden="true"
      class="scroll-progress-bar"
      :style="{ transform: `scaleX(${scrollProgress})` }"
    />

    <!-- Mobile Navigation Panel -->
    <div
      v-if="mobileMenuOpen"
      class="lg:hidden absolute top-full left-0 right-0 bg-[var(--canvas-bg)] border-b-[1.5px] border-[var(--comic-border)] shadow-[0_12px_24px_-8px_color-mix(in_srgb,var(--shadow-ink)_35%,transparent)] px-5 py-4 flex flex-col gap-4 z-50"
    >
      <nav class="grid grid-cols-2 gap-2" :aria-label="c.navAriaLabel">
        <button
          v-for="sec in [
            { id: 'home', label: c.homeLabel },
            { id: 'about', label: c.aboutLabel },
            { id: 'works', label: c.worksLabel },
            { id: 'skills', label: c.skillsLabel },
            { id: 'experience', label: c.experienceLabel },
            { id: 'contact', label: c.contactLabel }
          ]"
          :key="sec.id"
          type="button"
          :class="[
            'min-h-[44px] px-3 py-2 rounded-xl border text-left text-sm font-bold transition-colors',
            activeSection === sec.id
              ? 'bg-[var(--brand-coral)] text-[var(--ink-on-coral)] border-[var(--comic-border)] shadow-[1.5px_1.5px_0px_var(--shadow-ink)]'
              : 'bg-[var(--surface-panel)] text-[var(--ink-primary)] border-[var(--comic-border)]/40 hover:bg-[var(--surface-subtle)]'
          ]"
          @click="navigateTo(sec.id)"
        >
          {{ sec.label }}
        </button>
      </nav>

      <div class="md:hidden flex items-center justify-between gap-2 pt-3 border-t border-[var(--comic-border)]/20">
        <div class="grid grid-cols-3 w-full gap-1.5 bg-[var(--surface-panel)] border border-[var(--comic-border)] rounded-xl p-1">
          <button
            type="button"
            :class="[
              'min-h-[40px] px-2 py-1.5 rounded-lg text-xs font-bold transition-colors',
              themePref === 'auto'
                ? 'bg-[var(--brand-sun)] text-[var(--ink-on-sun)] border border-[var(--comic-border)]'
                : 'text-[var(--ink-muted)]'
            ]"
            @click="emit('applyTheme', 'auto')"
          >
            {{ c.themeLabels.auto }}
          </button>
          <button
            type="button"
            :class="[
              'min-h-[40px] px-2 py-1.5 rounded-lg text-xs font-bold transition-colors',
              themePref === 'light'
                ? 'bg-[var(--brand-coral)] text-[var(--ink-on-coral)] border border-[var(--comic-border)]'
                : 'text-[var(--ink-muted)]'
            ]"
            @click="emit('applyTheme', 'light')"
          >
            {{ c.themeLabels.light }}
          </button>
          <button
            type="button"
            :class="[
              'min-h-[40px] px-2 py-1.5 rounded-lg text-xs font-bold transition-colors',
              themePref === 'dark'
                ? 'bg-[var(--brand-mint)] text-[var(--ink-on-mint)] border border-[var(--comic-border)]'
                : 'text-[var(--ink-muted)]'
            ]"
            @click="emit('applyTheme', 'dark')"
          >
            {{ c.themeLabels.dark }}
          </button>
        </div>
      </div>
    </div>
  </header>
</template>
