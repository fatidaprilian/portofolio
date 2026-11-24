<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { getCareerProfileByLanguage } from './data/careerProfile'
import { getProjectsByLanguage } from './data/projects'
import { copy } from './data/locales.js'
import { useScrollMotion } from './composables/useScrollMotion'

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
const themeAnnouncement = ref('')
const activeProject = ref(null)
const isCommandPaletteOpen = ref(false)

const {
  scrollProgress,
  activeSection,
  isScrolled,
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

const chapterItems = computed(() => [
  { id: 'home', code: '01', label: c.value.homeLabel },
  { id: 'about', code: '02', label: c.value.aboutLabel },
  { id: 'works', code: '03', label: c.value.worksLabel },
  { id: 'skills', code: '04', label: c.value.skillsLabel },
  { id: 'experience', code: '05', label: c.value.experienceLabel },
  { id: 'contact', code: '06', label: c.value.contactLabel }
])

const formatThemeAnnouncement = (pref) => {
  const label = c.value.themeLabels[pref] || pref
  const template = c.value.themeActiveAnnouncement || '{theme}'
  return template.replace('{theme}', label)
}

const applyTheme = (pref) => {
  themePref.value = pref
  const matches = window.matchMedia('(prefers-color-scheme: dark)').matches
  const next = pref === 'auto' ? (matches ? 'dark' : 'light') : pref
  resolvedTheme.value = next
  document.documentElement.setAttribute('data-theme', next)
  document.documentElement.setAttribute('data-theme-pref', pref)
  try {
    localStorage.setItem('portfolio-theme', pref)
  } catch (_) {}
  themeAnnouncement.value = formatThemeAnnouncement(pref)
}

let mediaQuery = null
const onSchemeChange = () => {
  if (themePref.value === 'auto') applyTheme('auto')
}

const toggleLang = () => {
  lang.value = lang.value === 'id' ? 'en' : 'id'
  try {
    localStorage.setItem('portfolio-lang', lang.value)
  } catch (_) {}
}

const onGlobalKeyDown = (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    isCommandPaletteOpen.value = !isCommandPaletteOpen.value
  }
}

watch(lang, (nextLang) => {
  document.documentElement.setAttribute('lang', nextLang)
  themeAnnouncement.value = formatThemeAnnouncement(themePref.value)
})

let overlayLocked = false
watch(
  [() => Boolean(activeProject.value), isCommandPaletteOpen],
  ([hasDrawer, hasPalette]) => {
    const shouldLock = hasDrawer || hasPalette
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
  applyTheme(pref)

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
    href="#home"
    class="sr-only focus:not-sr-only fixed top-4 left-4 z-[250] bg-[var(--ink-primary)] text-[var(--ink-inverse)] px-4 py-2 rounded-lg font-semibold focus-visible:ring-2 focus-visible:ring-[var(--brand-coral)] focus-visible:ring-offset-2"
  >
    {{ c.skip }}
  </a>

  <span class="sr-only" role="status" aria-live="polite">
    {{ themeAnnouncement }}
  </span>

  <Navbar
    :c="c"
    :themePref="themePref"
    :lang="lang"
    :activeSection="activeSection"
    :scrollProgress="scrollProgress"
    :isScrolled="isScrolled"
    @goToSection="scrollToSection"
    @applyTheme="applyTheme"
    @toggleLang="toggleLang"
    @openCmdPalette="isCommandPaletteOpen = true"
  />

  <!-- Desktop Chapter Rail -->
  <nav
    class="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
    :aria-label="c.chapterRailAria"
  >
    <div class="relative flex flex-col items-end gap-2.5 pr-3">
      <span
        aria-hidden="true"
        class="absolute right-[5px] top-2 bottom-2 w-[1.5px] bg-[var(--comic-border)]/20 rounded-full"
      />
      <span
        aria-hidden="true"
        class="absolute right-[5px] top-2 bottom-2 w-[1.5px] bg-[var(--brand-coral)] rounded-full origin-top"
        :style="{ transform: `scaleY(${scrollProgress})` }"
      />

      <button
        v-for="item in chapterItems"
        :key="item.id"
        type="button"
        class="group relative flex items-center gap-2.5 py-0.5 text-right"
        :aria-label="`${item.code} ${item.label}`"
        :aria-current="activeSection === item.id ? 'location' : undefined"
        @click="scrollToSection(item.id)"
      >
        <span
          :class="[
            'font-mono text-[10px] font-bold px-2 py-0.5 rounded border border-[var(--comic-border)] bg-[var(--surface-panel)] text-[var(--ink-primary)] shadow-[1px_1px_0px_var(--shadow-ink)] transition-opacity duration-150 pointer-events-none',
            activeSection === item.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
          ]"
        >
          {{ item.code }} · {{ item.label }}
        </span>
        <span
          aria-hidden="true"
          :class="[
            'relative z-10 w-3 h-3 rounded-full border-[1.5px] border-[var(--comic-border)] transition-transform duration-150',
            activeSection === item.id
              ? 'bg-[var(--brand-coral)] scale-110'
              : 'bg-[var(--surface-panel)] group-hover:bg-[var(--brand-sun)]'
          ]"
        />
      </button>
    </div>
  </nav>

  <main id="main-content">
    <Hero :c="c" @goToSection="scrollToSection" />

    <About :c="c" />

    <Works :c="c" :projects="projects" @selectProject="(p) => activeProject = p" />

    <Skills :c="c" :profile="profile" />

    <Experience :c="c" :profile="profile" />

    <Contact :c="c" :profile="profile" />
  </main>

  <Footer :c="c" :currentYear="currentYear" @scrollToTop="scrollToTop" />

  <Transition name="drawer-slide">
    <SpecDrawer
      v-if="activeProject"
      :activeProject="activeProject"
      :c="c"
      @close="activeProject = null"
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
    @applyTheme="applyTheme"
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
  transform: translateX(100%);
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
