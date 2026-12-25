<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { ChevronRight, Menu, Monitor, Moon, Search, Sun, X } from 'lucide-vue-next'

const props = defineProps({
  c: { type: Object, required: true },
  themePref: { type: String, required: true },
  resolvedTheme: { type: String, default: 'light' },
  lang: { type: String, required: true },
  activeSection: { type: String, required: true },
  scrollProgress: { type: Number, default: 0 },
  isScrolled: { type: Boolean, default: false }
})

const emit = defineEmits(['goToSection', 'applyTheme', 'toggleLang', 'openCmdPalette', 'mobileMenuChange'])
const mobileMenuOpen = ref(false)
const shortcutHint = ref('Ctrl K')
const navRef = ref(null)
const navBtnMap = ref({})
const pillStyle = ref({
  opacity: 0,
  transform: 'translate3d(0px, 0, 0) scaleX(0)'
})

let resizeObserver = null
let desktopMedia = null
let isMounted = false
const onDesktopMediaChange = (e) => {
  if (e.matches && mobileMenuOpen.value) {
    mobileMenuOpen.value = false
  }
}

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

const setNavBtnRef = (id, el) => {
  if (el) navBtnMap.value[id] = el
}

const updatePillPosition = async () => {
  await nextTick()
  const activeEl = navBtnMap.value[props.activeSection]
  if (!activeEl || !navRef.value) return
  const left = activeEl.offsetLeft
  const width = activeEl.offsetWidth
  if (width <= 0) return
  const inset = 12
  const indicatorWidth = Math.max(12, width - inset * 2)
  // Base width of indicator element is 100px so scaleX stays strictly GPU-composited without distorting pill corners.
  pillStyle.value = {
    opacity: 1,
    transform: `translate3d(${left + inset}px, 0, 0) scaleX(${(indicatorWidth / 100).toFixed(4)})`
  }
}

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

watch([() => props.activeSection, () => props.lang], () => {
  updatePillPosition()
})

watch(mobileMenuOpen, (open) => {
  emit('mobileMenuChange', open)
})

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

  isMounted = true
  updatePillPosition()
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (isMounted) updatePillPosition()
    })
  }
  if (navRef.value && typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(updatePillPosition)
    resizeObserver.observe(navRef.value)
  }

  desktopMedia = window.matchMedia('(min-width: 1024px)')
  if (desktopMedia.addEventListener) desktopMedia.addEventListener('change', onDesktopMediaChange)
  else desktopMedia.addListener(onDesktopMediaChange)
})

onUnmounted(() => {
  isMounted = false
  if (mobileMenuOpen.value) {
    emit('mobileMenuChange', false)
  }
  window.removeEventListener('keydown', onKeyDown)
  if (resizeObserver) {
    resizeObserver.disconnect()
    resizeObserver = null
  }
  if (desktopMedia) {
    if (desktopMedia.removeEventListener) desktopMedia.removeEventListener('change', onDesktopMediaChange)
    else desktopMedia.removeListener(onDesktopMediaChange)
    desktopMedia = null
  }
})
</script>

<template>
  <header class="top-nav" :data-scrolled="isScrolled" role="banner">
    <div class="flex items-center">
      <button
        type="button"
        class="font-extrabold text-[15px] sm:text-base tracking-[-0.03em] text-[var(--ink-primary)] flex items-center min-h-[44px] whitespace-nowrap shrink-0"
        @click="navigateTo('home')"
        :aria-label="c.brandHomeAria"
      >
        <span>Farid Eka</span>
      </button>
    </div>

    <nav
      ref="navRef"
      class="hidden lg:flex relative items-center gap-1 p-1 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-panel)]/70"
      :aria-label="c.navAriaLabel"
    >
      <span
        aria-hidden="true"
        class="nav-active-indicator absolute bottom-[5px] left-0 h-[2px] w-[100px] bg-[var(--accent-primary)] origin-left transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
        :style="pillStyle"
      />
      <button
        v-for="item in navItems"
        :key="item.id"
        :ref="(el) => setNavBtnRef(item.id, el)"
        type="button"
        :class="['nav-link', { 'is-active': activeSection === item.id }]"
        @click="navigateTo(item.id)"
      >
        {{ item.label }}
      </button>
    </nav>

    <div class="flex items-center gap-1.5 sm:gap-2">
      <button
        type="button"
        class="inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] md:min-h-[38px] md:min-w-0 md:px-3 md:py-1.5 rounded-full bg-[var(--surface-panel)] hover:bg-[var(--surface-subtle)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] text-xs text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors"
        @click="emit('openCmdPalette')"
        :aria-label="c.openCmdPaletteAria"
      >
        <Search class="w-4 h-4 md:w-3.5 md:h-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
        <span class="hidden md:inline font-medium">{{ c.cmdBadge }}</span>
        <kbd class="hidden md:inline font-mono text-[10px] font-medium bg-[var(--surface-subtle)] border border-[var(--border-hairline)] px-1.5 py-0.5 rounded-full text-[var(--ink-muted)]">{{ shortcutHint }}</kbd>
      </button>

      <button
        type="button"
        class="hidden md:inline-flex items-center gap-2 min-h-[38px] px-3 py-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-panel)] hover:bg-[var(--surface-subtle)] hover:border-[var(--border-strong)] text-xs font-semibold text-[var(--ink-primary)] transition-colors"
        @click="cycleTheme($event)"
        :aria-label="themeCycleAriaLabel"
      >
        <Monitor v-if="themePref === 'auto'" class="w-3.5 h-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
        <Sun v-else-if="themePref === 'light'" class="w-3.5 h-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
        <Moon v-else class="w-3.5 h-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
        <span>{{ currentThemeLabel }}</span>
      </button>

      <button
        type="button"
        class="font-mono text-xs font-bold min-h-[44px] min-w-[44px] md:min-h-[38px] md:min-w-[40px] px-2.5 py-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-panel)] hover:bg-[var(--surface-subtle)] hover:border-[var(--border-strong)] text-[var(--ink-primary)] transition-colors"
        @click="emit('toggleLang')"
        :aria-label="c.switchLangAria"
      >
        {{ lang === 'id' ? 'EN' : 'ID' }}
      </button>

      <button
        type="button"
        class="lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--surface-panel)] hover:bg-[var(--surface-subtle)] text-[var(--ink-primary)] transition-colors"
        @click="mobileMenuOpen = !mobileMenuOpen"
        :aria-expanded="mobileMenuOpen"
        aria-controls="mobile-nav-panel"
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

    <!-- Mobile Navigation Backdrop -->
    <Transition name="nav-backdrop">
      <div
        v-if="mobileMenuOpen"
        class="lg:hidden fixed inset-0 top-full h-[100dvh] bg-black/40 backdrop-blur-[2px] z-40"
        aria-hidden="true"
        @click="mobileMenuOpen = false"
      />
    </Transition>

    <!-- Mobile Navigation Panel -->
    <Transition name="nav-panel">
      <div
        v-if="mobileMenuOpen"
        id="mobile-nav-panel"
        class="lg:hidden absolute top-full left-0 right-0 bg-[var(--canvas-bg)] border-b border-[var(--border-hairline)] shadow-[var(--shadow-float)] px-4 pt-3 pb-4 flex flex-col gap-3 z-50 max-h-[calc(100dvh-65px)] overflow-y-auto overscroll-contain"
      >
      <nav
        class="flex flex-col divide-y divide-[var(--border-hairline)] rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-panel)] overflow-hidden"
        :aria-label="c.navAriaLabel"
      >
        <button
          v-for="(sec, idx) in navItems"
          :key="sec.id"
          type="button"
          :class="[
            'min-h-[48px] px-4 py-2.5 flex items-center justify-between gap-3 text-left text-sm font-semibold transition-colors',
            activeSection === sec.id
              ? 'bg-[var(--accent-primary)] text-[var(--ink-on-accent)]'
              : 'text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]'
          ]"
          @click="navigateTo(sec.id)"
        >
          <span class="flex items-center gap-3 min-w-0">
            <span
              :class="[
                'font-mono text-[11px] font-semibold tabular-nums',
                activeSection === sec.id ? 'text-[var(--ink-on-accent)]/80' : 'text-[var(--ink-muted)]'
              ]"
            >
              {{ String(idx + 1).padStart(2, '0') }}
            </span>
            <span class="truncate">{{ sec.label }}</span>
          </span>
          <span class="flex items-center gap-2 shrink-0">
            <span
              v-if="activeSection === sec.id"
              class="w-1.5 h-1.5 rounded-full bg-[var(--ink-on-accent)]"
              aria-hidden="true"
            />
            <ChevronRight class="w-4 h-4 opacity-75" aria-hidden="true" />
          </span>
        </button>
      </nav>

      <div class="md:hidden flex items-center justify-between gap-2 pt-3 border-t border-[var(--border-hairline)]">
        <div class="grid grid-cols-3 w-full gap-1.5 bg-[var(--surface-panel)] border border-[var(--border-hairline)] rounded-xl p-1">
          <button
            type="button"
            :class="[
              'min-h-[44px] px-2 py-1.5 rounded-lg text-xs font-semibold transition-colors',
              themePref === 'auto'
                ? 'bg-[var(--ink-primary)] text-[var(--ink-inverse)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
            ]"
            @click="onThemeSelect('auto', $event)"
          >
            {{ c.themeLabels.auto }}
          </button>
          <button
            type="button"
            :class="[
              'min-h-[44px] px-2 py-1.5 rounded-lg text-xs font-semibold transition-colors',
              themePref === 'light'
                ? 'bg-[var(--ink-primary)] text-[var(--ink-inverse)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
            ]"
            @click="onThemeSelect('light', $event)"
          >
            {{ c.themeLabels.light }}
          </button>
          <button
            type="button"
            :class="[
              'min-h-[44px] px-2 py-1.5 rounded-lg text-xs font-semibold transition-colors',
              themePref === 'dark'
                ? 'bg-[var(--ink-primary)] text-[var(--ink-inverse)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
            ]"
            @click="onThemeSelect('dark', $event)"
          >
            {{ c.themeLabels.dark }}
          </button>
        </div>
      </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.nav-backdrop-enter-active,
.nav-backdrop-leave-active {
  transition: opacity 180ms ease;
}
.nav-backdrop-enter-from,
.nav-backdrop-leave-to {
  opacity: 0;
}

.nav-panel-enter-active,
.nav-panel-leave-active {
  transition: opacity 180ms ease, transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}
.nav-panel-enter-from,
.nav-panel-leave-to {
  opacity: 0;
  transform: translate3d(0, -8px, 0);
}

@media (prefers-reduced-motion: reduce) {
  .nav-panel-enter-from,
  .nav-panel-leave-to {
    transform: none;
  }
  .nav-active-indicator {
    transition: none;
  }
}
</style>
