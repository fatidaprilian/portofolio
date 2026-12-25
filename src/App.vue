<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { getCareerProfileByLanguage } from './data/careerProfile'
import { getProjectsByLanguage } from './data/projects'
import { copy } from './data/locales.js'
import { useScrollMotion } from './composables/useScrollMotion'
import { runThemeTransition } from './composables/useThemeTransition'

import Navbar from './components/layout/Navbar.vue'
import Hero from './components/sections/Hero.vue'
import About from './components/sections/About.vue'
import Works from './components/sections/Works.vue'
import Skills from './components/sections/Skills.vue'
import Experience from './components/sections/Experience.vue'
import Contact from './components/sections/Contact.vue'
import Footer from './components/layout/Footer.vue'
import SpecDrawer from './components/ui/SpecDrawer.vue'
import CommandPalette from './components/ui/CommandPalette.vue'

const currentYear = new Date().getFullYear()
const lang = ref('id')
const themePref = ref('auto')
const resolvedTheme = ref('light')
const statusAnnouncement = ref('')
const activeProject = ref(null)
const isCommandPaletteOpen = ref(false)
const isMobileMenuOpen = ref(false)

const {
  scrollProgress,
  activeSection,
  isScrolled,
  prefersReducedMotion,
  initScrollMotion,
  scrollToSection,
  scrollToTop,
  lockScroll,
  unlockScroll,
  destroyScrollMotion
} = useScrollMotion()

const c = computed(() => copy[lang.value])
const projects = computed(() => getProjectsByLanguage(lang.value))
const profile = computed(() => getCareerProfileByLanguage(lang.value))

const formatThemeAnnouncement = (pref) => {
  const label = c.value.themeLabels[pref] || pref
  const template = c.value.themeActiveAnnouncement || '{theme}'
  return template.replace('{theme}', label)
}

const applyThemeDirect = (pref) => {
  themePref.value = pref
  const matches = window.matchMedia('(prefers-color-scheme: dark)').matches
  const next = pref === 'auto' ? (matches ? 'dark' : 'light') : pref
  resolvedTheme.value = next
  document.documentElement.setAttribute('data-theme', next)
  document.documentElement.setAttribute('data-theme-pref', pref)
  try {
    localStorage.setItem('portfolio-theme', pref)
  } catch (_) {}
  statusAnnouncement.value = formatThemeAnnouncement(pref)
}

const handleApplyTheme = (pref, event) => {
  runThemeTransition(() => applyThemeDirect(pref), event, prefersReducedMotion.value)
}

let mediaQuery = null
const onSchemeChange = () => {
  if (themePref.value === 'auto') applyThemeDirect('auto')
}

const toggleLang = () => {
  lang.value = lang.value === 'id' ? 'en' : 'id'
  try {
    localStorage.setItem('portfolio-lang', lang.value)
  } catch (_) {}
}

const openProjectById = (id) => {
  const match = projects.value.find((p) => p.id === id)
  if (match) activeProject.value = match
}

const navigateActiveProject = (delta) => {
  if (!activeProject.value || !projects.value.length) return
  const idx = projects.value.findIndex((p) => p.id === activeProject.value.id)
  if (idx === -1) return
  const nextIdx = (idx + delta + projects.value.length) % projects.value.length
  activeProject.value = projects.value[nextIdx]
}

const onGlobalKeyDown = (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    isCommandPaletteOpen.value = !isCommandPaletteOpen.value
  }
}

watch(lang, (nextLang) => {
  document.documentElement.setAttribute('lang', nextLang)
  statusAnnouncement.value = formatThemeAnnouncement(themePref.value)
  if (activeProject.value) {
    const refreshed = projects.value.find((p) => p.id === activeProject.value.id)
    if (refreshed) activeProject.value = refreshed
  }
})

let overlayLocked = false
watch(
  [() => Boolean(activeProject.value), isCommandPaletteOpen, isMobileMenuOpen],
  ([hasDrawer, hasPalette, hasMobileMenu]) => {
    const shouldLock = hasDrawer || hasPalette || hasMobileMenu
    if (shouldLock && !overlayLocked) {
      lockScroll()
      overlayLocked = true
    } else if (!shouldLock && overlayLocked) {
      unlockScroll()
      overlayLocked = false
    }
  }
)

onMounted(() => {
  try {
    const savedLang = localStorage.getItem('portfolio-lang')
    if (savedLang === 'id' || savedLang === 'en') lang.value = savedLang
  } catch (_) {}
  document.documentElement.setAttribute('lang', lang.value)

  let pref = 'auto'
  try {
    const saved = localStorage.getItem('portfolio-theme')
    if (saved === 'auto' || saved === 'light' || saved === 'dark') pref = saved
  } catch (_) {}
  applyThemeDirect(pref)

  mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  if (mediaQuery.addEventListener) mediaQuery.addEventListener('change', onSchemeChange)
  else mediaQuery.addListener(onSchemeChange)

  window.addEventListener('keydown', onGlobalKeyDown)
  initScrollMotion(['home', 'about', 'works', 'skills', 'experience', 'contact'])
})

onUnmounted(() => {
  if (overlayLocked) {
    unlockScroll()
    overlayLocked = false
  }
  destroyScrollMotion()
  if (mediaQuery) {
    if (mediaQuery.removeEventListener) mediaQuery.removeEventListener('change', onSchemeChange)
    else mediaQuery.removeListener(onSchemeChange)
  }
  window.removeEventListener('keydown', onGlobalKeyDown)
})
</script>

<template>
  <a
    href="#main-content"
    class="sr-only focus:not-sr-only fixed top-4 left-4 z-[250] bg-[var(--ink-primary)] text-[var(--ink-inverse)] px-4 py-2 rounded-lg font-semibold focus-visible:ring-2 focus-visible:ring-[var(--accent-focus)] focus-visible:ring-offset-2"
  >
    {{ c.skip }}
  </a>

  <span class="sr-only" role="status" aria-live="polite">
    {{ statusAnnouncement }}
  </span>

  <Navbar
    :c="c"
    :themePref="themePref"
    :resolvedTheme="resolvedTheme"
    :lang="lang"
    :activeSection="activeSection"
    :scrollProgress="scrollProgress"
    :isScrolled="isScrolled"
    @goToSection="scrollToSection"
    @applyTheme="handleApplyTheme"
    @toggleLang="toggleLang"
    @openCmdPalette="isCommandPaletteOpen = true"
    @mobileMenuChange="(open) => { isMobileMenuOpen = open }"
  />

  <main id="main-content" tabindex="-1" class="focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-focus)]">
    <Hero :c="c" @goToSection="scrollToSection" />

    <About :c="c" />

    <Works :c="c" :projects="projects" :lang="lang" @selectProject="(p) => activeProject = p" />

    <Skills :c="c" @openProjectById="openProjectById" />

    <Experience :c="c" :profile="profile" />

    <Contact :c="c" :profile="profile" />
  </main>

  <Footer :c="c" :profile="profile" :currentYear="currentYear" @scrollToTop="scrollToTop" />

  <Transition name="drawer-slide">
    <SpecDrawer
      v-if="activeProject"
      :activeProject="activeProject"
      :c="c"
      :lang="lang"
      :canNavigate="projects.length > 1"
      @close="activeProject = null"
      @navigate="navigateActiveProject"
    />
  </Transition>

  <CommandPalette
    :isOpen="isCommandPaletteOpen"
    :c="c"
    :projects="projects"
    :profile="profile"
    :themePref="themePref"
    :lang="lang"
    @close="isCommandPaletteOpen = false"
    @goToSection="scrollToSection"
    @selectProject="(p) => { activeProject = p; isCommandPaletteOpen = false }"
    @applyTheme="handleApplyTheme"
    @toggleLang="toggleLang"
  />
</template>

<style>
.drawer-slide-enter-active,
.drawer-slide-leave-active {
  transition: opacity 0.25s ease;
}
.drawer-slide-enter-from,
.drawer-slide-leave-to {
  opacity: 0;
}
.drawer-slide-enter-active .spec-drawer-panel,
.drawer-slide-leave-active .spec-drawer-panel {
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
.drawer-slide-enter-from .spec-drawer-panel,
.drawer-slide-leave-to .spec-drawer-panel {
  transform: translate3d(0, 100%, 0);
}
@media (min-width: 640px) {
  .drawer-slide-enter-from .spec-drawer-panel,
  .drawer-slide-leave-to .spec-drawer-panel {
    transform: translate3d(100%, 0, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .drawer-slide-enter-active .spec-drawer-panel,
  .drawer-slide-leave-active .spec-drawer-panel {
    transition: opacity 0.15s ease;
  }
  .drawer-slide-enter-from .spec-drawer-panel,
  .drawer-slide-leave-to .spec-drawer-panel {
    transform: none;
  }
}
</style>
