<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { Menu, Monitor, Moon, Search, Sun, X } from 'lucide-vue-next'

const props = defineProps({
  c: { type: Object, required: true },
  themePref: { type: String, required: true },
  resolvedTheme: { type: String, default: 'light' },
  lang: { type: String, required: true },
  activeSection: { type: String, required: true },
  scrollProgress: { type: Number, default: 0 },
  isScrolled: { type: Boolean, default: false }
})

const emit = defineEmits(['goToSection', 'applyTheme', 'toggleLang', 'openCmdPalette'])
const mobileMenuOpen = ref(false)
const shortcutHint = ref('Ctrl K')

const themeOrder = ['auto', 'light', 'dark']
const currentThemeLabel = computed(() => props.c.themeLabels?.[props.themePref] || props.themePref)
const themeCycleAriaLabel = computed(() =>
  (props.c.themeCycleAria || '{theme}').replace('{theme}', currentThemeLabel.value)
)
const navItems = computed(() => [
  { id: 'home', label: props.c.homeLabel },
  { id: 'about', label: props.c.aboutLabel },
  { id: 'works', label: props.c.worksLabel },
  { id: 'skills', label: props.c.skillsLabel },
  { id: 'experience', label: props.c.experienceLabel },
  { id: 'contact', label: props.c.contactLabel }
])

const navigateTo = (id) => {
  mobileMenuOpen.value = false
  emit('goToSection', id)
}

const cycleTheme = (event) => {
  const idx = themeOrder.indexOf(props.themePref)
  const next = themeOrder[(idx + 1) % themeOrder.length]
  emit('applyTheme', next, event)
}

const onThemeSelect = (pref, event) => {
  emit('applyTheme', pref, event)
}

const onKeyDown = (e) => {
  if (e.key === 'Escape' && mobileMenuOpen.value) {
    mobileMenuOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
  const platform =
    navigator.userAgentData?.platform ||
    navigator.platform ||
    navigator.userAgent ||
    ''
  if (/mac|iphone|ipad|ipod/i.test(platform)) {
    shortcutHint.value = '⌘K'
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
})
</script>

<template>
  <header class="top-nav" :data-scrolled="isScrolled" role="banner">
    <div class="flex items-center gap-3 sm:gap-4">
      <button
        type="button"
        class="font-black text-lg sm:text-xl tracking-tight text-[var(--ink-primary)] flex items-center gap-0.5 min-h-[44px]"
        @click="navigateTo('home')"
        :aria-label="c.brandHomeAria"
      >
        <span>FARID EKA</span><span class="text-[var(--brand-coral-text)] font-black text-2xl leading-none">;</span>
      </button>

      <button
        type="button"
        class="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 min-h-[40px] rounded-lg bg-[var(--surface-panel)] hover:bg-[var(--surface-subtle)] border border-[var(--comic-border)] shadow-[1.5px_1.5px_0px_var(--shadow-ink)] text-xs text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors"
        @click="emit('openCmdPalette')"
        :aria-label="c.openCmdPaletteAria"
      >
        <Search class="w-3.5 h-3.5 text-[var(--brand-coral-text)]" aria-hidden="true" />
        <span class="font-bold text-[var(--ink-primary)]">{{ c.cmdBadge }}</span>
        <kbd class="font-mono text-[10px] font-bold bg-[var(--canvas-bg)] border border-[var(--comic-border)] px-1.5 py-0.5 rounded text-[var(--ink-muted)]">{{ shortcutHint }}</kbd>
      </button>
    </div>

    <nav class="hidden lg:flex items-center gap-6" :aria-label="c.navAriaLabel">
      <button
        v-for="item in navItems"
        :key="item.id"
        type="button"
        :class="['nav-link', { 'is-active': activeSection === item.id }]"
        @click="navigateTo(item.id)"
      >
        {{ item.label }}
      </button>
    </nav>

    <div class="flex items-center gap-2">
      <button
        type="button"
        class="sm:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg bg-[var(--surface-panel)] border border-[var(--comic-border)] shadow-[1.5px_1.5px_0px_var(--shadow-ink)] text-[var(--ink-primary)]"
        @click="emit('openCmdPalette')"
        :aria-label="c.openCmdPaletteAria"
      >
        <Search class="w-4 h-4 text-[var(--brand-coral-text)]" aria-hidden="true" />
      </button>

      <button
        type="button"
        class="hidden md:inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 rounded-lg border border-[var(--comic-border)] bg-[var(--surface-panel)] hover:bg-[var(--surface-subtle)] shadow-[1.5px_1.5px_0px_var(--shadow-ink)] text-xs font-bold text-[var(--ink-primary)] transition-colors"
        @click="cycleTheme($event)"
        :aria-label="themeCycleAriaLabel"
      >
        <Monitor v-if="themePref === 'auto'" class="w-3.5 h-3.5 text-[var(--brand-coral-text)]" aria-hidden="true" />
        <Sun v-else-if="themePref === 'light'" class="w-3.5 h-3.5 text-[var(--brand-coral-text)]" aria-hidden="true" />
        <Moon v-else class="w-3.5 h-3.5 text-[var(--brand-mint-text)]" aria-hidden="true" />
        <span>{{ currentThemeLabel }}</span>
      </button>

      <button
        type="button"
        class="font-mono text-xs font-black min-h-[44px] min-w-[44px] md:min-h-[40px] md:min-w-[40px] px-2.5 py-1.5 rounded-lg border border-[var(--comic-border)] bg-[var(--surface-panel)] hover:bg-[var(--surface-subtle)] shadow-[1.5px_1.5px_0px_var(--shadow-ink)] text-[var(--ink-primary)] transition-colors"
        @click="emit('toggleLang')"
        :aria-label="c.switchLangAria"
      >
        {{ lang === 'id' ? 'EN' : 'ID' }}
      </button>

      <button
        type="button"
        class="lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg border border-[var(--comic-border)] bg-[var(--surface-panel)] hover:bg-[var(--surface-subtle)] shadow-[1.5px_1.5px_0px_var(--shadow-ink)] text-[var(--ink-primary)] transition-colors"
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
          v-for="sec in navItems"
          :key="sec.id"
          type="button"
          :class="[
            'min-h-[44px] px-3 py-2 rounded-lg border text-left text-sm font-bold transition-colors',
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
        <div class="grid grid-cols-3 w-full gap-1.5 bg-[var(--surface-panel)] border border-[var(--comic-border)] rounded-lg p-1">
          <button
            type="button"
            :class="[
              'min-h-[44px] px-2 py-1.5 rounded-md text-xs font-bold transition-colors',
              themePref === 'auto'
                ? 'bg-[var(--brand-sun)] text-[var(--ink-on-sun)] border border-[var(--comic-border)]'
                : 'text-[var(--ink-muted)]'
            ]"
            @click="onThemeSelect('auto', $event)"
          >
            {{ c.themeLabels.auto }}
          </button>
          <button
            type="button"
            :class="[
              'min-h-[44px] px-2 py-1.5 rounded-md text-xs font-bold transition-colors',
              themePref === 'light'
                ? 'bg-[var(--brand-coral)] text-[var(--ink-on-coral)] border border-[var(--comic-border)]'
                : 'text-[var(--ink-muted)]'
            ]"
            @click="onThemeSelect('light', $event)"
          >
            {{ c.themeLabels.light }}
          </button>
          <button
            type="button"
            :class="[
              'min-h-[44px] px-2 py-1.5 rounded-md text-xs font-bold transition-colors',
              themePref === 'dark'
                ? 'bg-[var(--brand-mint)] text-[var(--ink-on-mint)] border border-[var(--comic-border)]'
                : 'text-[var(--ink-muted)]'
            ]"
            @click="onThemeSelect('dark', $event)"
          >
            {{ c.themeLabels.dark }}
          </button>
        </div>
      </div>
    </div>
  </header>
</template>
