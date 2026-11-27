<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import {
  Search,
  ArrowRight,
  FolderGit2,
  Mail,
  Download,
  Moon,
  Sun,
  Languages,
  Check,
  X,
  Compass,
  Video,
  Volume2,
  VolumeX
} from 'lucide-vue-next'
import { useTactileSound } from '../../composables/useTactileSound'

const props = defineProps({
  isOpen: { type: Boolean, required: true },
  c: { type: Object, required: true },
  projects: { type: Array, required: true },
  profile: { type: Object, required: true },
  themePref: { type: String, required: true },
  lang: { type: String, required: true }
})

const emit = defineEmits([
  'close',
  'goToSection',
  'selectProject',
  'applyTheme',
  'toggleLang',
  'soundToggled'
])

const searchQuery = ref('')
const selectedIndex = ref(0)
const dialogRef = ref(null)
const inputRef = ref(null)
const listContainerRef = ref(null)
const emailCopied = ref(false)

const { soundEnabled, toggleSound, playClick, playSuccess, playTransition } = useTactileSound()

let copyTimer = null
let previousFocus = null

const sections = [
  { id: 'home', labelKey: 'homeLabel', icon: Compass },
  { id: 'about', labelKey: 'aboutLabel', icon: Compass },
  { id: 'works', labelKey: 'worksLabel', icon: FolderGit2 },
  { id: 'skills', labelKey: 'skillsLabel', icon: Compass },
  { id: 'experience', labelKey: 'experienceLabel', icon: Compass },
  { id: 'contact', labelKey: 'contactLabel', icon: Mail }
]

const filteredItems = computed(() => {
  const q = searchQuery.value.toLowerCase().trim()
  const items = []
  const contactEmail = props.profile?.contactActions?.emailValue || ''
  const meetingUrl = props.profile?.contactActions?.meetingUrl || 'https://calendar.app.google/yND5q1Mz91fp9CP8A'

  sections.forEach((sec) => {
    const label = props.c[sec.labelKey] || sec.id
    if (!q || label.toLowerCase().includes(q) || sec.id.toLowerCase().includes(q)) {
      items.push({
        id: `nav-${sec.id}`,
        group: props.c.cmdGroupNav,
        label,
        sublabel: `#${sec.id}`,
        icon: sec.icon,
        action: () => {
          playClick()
          emit('goToSection', sec.id)
          emit('close')
        }
      })
    }
  })

  props.projects.forEach((proj) => {
    const titleMatch = proj.title.toLowerCase().includes(q)
    const tagsMatch = proj.tags?.some((t) => t.toLowerCase().includes(q))
    if (!q || titleMatch || tagsMatch) {
      items.push({
        id: `proj-${proj.title}`,
        group: props.c.cmdGroupProjects,
        label: proj.title,
        sublabel: proj.role || proj.year,
        icon: FolderGit2,
        badge: proj.year,
        action: () => {
          playClick()
          emit('selectProject', proj)
          emit('close')
        }
      })
    }
  })

  const currentThemeLabel = props.c.themeLabels?.[props.themePref] || props.themePref
  const actions = [
    {
      id: 'act-copy-email',
      group: props.c.cmdGroupActions,
      label: props.c.cmdCopyEmail,
      sublabel: contactEmail,
      icon: Mail,
      action: async () => {
        if (!contactEmail) {
          emit('close')
          return
        }
        try {
          await navigator.clipboard.writeText(contactEmail)
          emailCopied.value = true
          playSuccess()
          if (copyTimer) clearTimeout(copyTimer)
          copyTimer = window.setTimeout(() => {
            emailCopied.value = false
            emit('close')
          }, 800)
        } catch (_) {
          emit('close')
        }
      }
    },
    {
      id: 'act-meeting',
      group: props.c.cmdGroupActions,
      label: props.c.cmdMeeting,
      sublabel: props.c.cmdMeetingSub,
      icon: Video,
      action: () => {
        playClick()
        window.open(meetingUrl, '_blank', 'noopener,noreferrer')
        emit('close')
      }
    },
    {
      id: 'act-download-cv',
      group: props.c.cmdGroupActions,
      label: props.c.cmdDownloadResume,
      sublabel: props.c.cmdResumeSub,
      icon: Download,
      action: () => {
        playClick()
        window.open('/CV_FaridEkaAprilian_ITDeveloper.pdf', '_blank', 'noopener,noreferrer')
        emit('close')
      }
    },
    {
      id: 'act-toggle-theme',
      group: props.c.cmdGroupActions,
      label: props.c.cmdToggleTheme,
      sublabel: `${props.c.cmdThemeCurrentPrefix} ${currentThemeLabel}`,
      icon: props.themePref === 'dark' ? Sun : Moon,
      action: (event) => {
        playTransition()
        const next = props.themePref === 'dark' ? 'light' : 'dark'
        emit('applyTheme', next, event)
      }
    },
    {
      id: 'act-toggle-lang',
      group: props.c.cmdGroupActions,
      label: props.c.cmdToggleLang,
      sublabel: props.lang === 'id' ? 'Bahasa Indonesia → English' : 'English → Bahasa Indonesia',
      icon: Languages,
      action: () => {
        playClick()
        emit('toggleLang')
      }
    },
    {
      id: 'act-toggle-sound',
      group: props.c.cmdGroupActions,
      label: props.c.cmdToggleSound,
      sublabel: `${props.c.cmdThemeCurrentPrefix} ${soundEnabled.value ? props.c.cmdSoundOn : props.c.cmdSoundOff}`,
      icon: soundEnabled.value ? Volume2 : VolumeX,
      action: () => {
        const next = toggleSound()
        emit('soundToggled', next)
      }
    }
  ]

  actions.forEach((act) => {
    if (!q || act.label.toLowerCase().includes(q) || act.sublabel.toLowerCase().includes(q)) {
      items.push(act)
    }
  })

  return items
})

const getFocusableElements = () => {
  if (!dialogRef.value) return []
  return Array.from(
    dialogRef.value.querySelectorAll(
      'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  )
}

const handleKeyDown = (e) => {
  if (!props.isOpen) return

  if (e.key === 'Escape') {
    e.preventDefault()
    emit('close')
    return
  }

  if (e.key === 'Tab') {
    const focusables = getFocusableElements()
    if (!focusables.length) return
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
    return
  }

  if (e.key === 'ArrowDown') {
    e.preventDefault()
    if (filteredItems.value.length > 0) {
      selectedIndex.value = (selectedIndex.value + 1) % filteredItems.value.length
      scrollToSelected()
    }
    return
  }

  if (e.key === 'ArrowUp') {
    e.preventDefault()
    if (filteredItems.value.length > 0) {
      selectedIndex.value =
        (selectedIndex.value - 1 + filteredItems.value.length) % filteredItems.value.length
      scrollToSelected()
    }
    return
  }

  if (e.key === 'Enter') {
    e.preventDefault()
    const active = filteredItems.value[selectedIndex.value]
    if (active) active.action()
  }
}

const scrollToSelected = () => {
  nextTick(() => {
    const list = listContainerRef.value
    if (!list) return
    const activeEl = list.querySelector(`[data-index="${selectedIndex.value}"]`)
    if (activeEl) activeEl.scrollIntoView({ block: 'nearest' })
  })
}

watch(
  () => props.isOpen,
  (open) => {
    if (open) {
      previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
      searchQuery.value = ''
      selectedIndex.value = 0
      emailCopied.value = false
      nextTick(() => {
        inputRef.value?.focus()
      })
    } else {
      if (copyTimer) {
        clearTimeout(copyTimer)
        copyTimer = null
      }
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus()
        previousFocus = null
      }
    }
  }
)

watch(searchQuery, () => {
  selectedIndex.value = 0
})

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
  if (copyTimer) clearTimeout(copyTimer)
})
</script>

<template>
  <Transition name="palette-fade">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-[300] flex items-start justify-center pt-[12vh] px-4 bg-black/60"
      @click="emit('close')"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cmd-palette-title"
    >
      <div
        ref="dialogRef"
        class="w-full max-w-xl bg-[var(--surface-panel)] border-2 border-[var(--comic-border)] rounded-2xl shadow-comic-lg overflow-hidden flex flex-col transition-transform duration-200"
        @click.stop
      >
        <div class="relative flex items-center px-4 py-3 border-b-2 border-[var(--comic-border)] bg-[var(--canvas-bg)]">
          <Search class="w-5 h-5 text-[var(--brand-coral)] shrink-0 mr-3" aria-hidden="true" />
          <input
            ref="inputRef"
            id="cmd-palette-title"
            v-model="searchQuery"
            type="text"
            class="w-full bg-transparent text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] text-base font-bold rounded-md px-1"
            :placeholder="c.cmdPrompt"
            :aria-label="c.cmdPrompt"
            autocomplete="off"
            spellcheck="false"
          />
          <button
            type="button"
            class="min-w-[40px] min-h-[40px] rounded-lg text-[var(--ink-primary)] hover:bg-[var(--brand-coral)] hover:text-[var(--ink-on-coral)] border border-[var(--comic-border)] transition-colors ml-2 inline-flex items-center justify-center shrink-0"
            @click="emit('close')"
            :aria-label="c.cmdCloseAria"
          >
            <X class="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div
          ref="listContainerRef"
          data-lenis-prevent
          class="max-h-[380px] overflow-y-auto p-3 flex flex-col gap-1"
          role="listbox"
        >
          <div
            v-if="filteredItems.length === 0"
            class="py-10 text-center text-[var(--ink-muted)] font-medium text-sm"
          >
            {{ c.cmdEmpty }}
          </div>

          <template v-else>
            <template v-for="(item, index) in filteredItems" :key="item.id">
              <div
                v-if="index === 0 || filteredItems[index - 1].group !== item.group"
                class="px-3 pt-2.5 pb-1 font-mono text-[11px] font-bold text-[var(--ink-muted)]"
                :class="{ 'pt-1': index === 0 }"
              >
                {{ item.group }}
              </div>

              <button
                type="button"
                :data-index="index"
                :class="[
                  'group w-full text-left flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer border transition-colors duration-150',
                  selectedIndex === index
                    ? 'bg-[var(--brand-coral)] text-[var(--ink-on-coral)] border-[var(--comic-border)] shadow-[2px_2px_0px_var(--shadow-ink)]'
                    : 'text-[var(--ink-primary)] bg-[var(--surface-panel)] border-transparent hover:border-[var(--comic-border)] hover:bg-[var(--surface-subtle)]'
                ]"
                role="option"
                :aria-selected="selectedIndex === index"
                @click="item.action($event)"
                @mouseenter="selectedIndex = index"
              >
                <div class="flex items-center gap-3 min-w-0">
                  <component
                    :is="item.icon"
                    aria-hidden="true"
                    :class="[
                      'w-4 h-4 shrink-0 transition-colors',
                      selectedIndex === index ? 'text-[var(--ink-on-coral)]' : 'text-[var(--brand-coral)]'
                    ]"
                  />
                  <div class="flex flex-col min-w-0">
                    <span class="text-sm font-black truncate leading-tight">{{ item.label }}</span>
                    <span
                      :class="[
                        'text-xs truncate leading-tight font-mono',
                        selectedIndex === index ? 'text-[var(--ink-on-coral)]/85' : 'text-[var(--ink-muted)]'
                      ]"
                    >
                      {{ item.sublabel }}
                    </span>
                  </div>
                </div>

                <div class="flex items-center gap-2 shrink-0 ml-3">
                  <span
                    v-if="item.badge"
                    :class="[
                      'font-mono text-[10px] font-black px-2 py-0.5 rounded border',
                      selectedIndex === index
                        ? 'border-[var(--ink-on-coral)] bg-black/15 text-[var(--ink-on-coral)]'
                        : 'border-[var(--comic-border)] text-[var(--ink-on-sun)] bg-[var(--brand-sun)]'
                    ]"
                  >
                    {{ item.badge }}
                  </span>
                  <span
                    v-if="item.id === 'act-copy-email' && emailCopied"
                    class="font-mono text-xs flex items-center gap-1 font-bold"
                  >
                    <Check class="w-3.5 h-3.5" aria-hidden="true" />
                    {{ c.cmdCopied }}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    :class="[
                      'w-4 h-4 transition-transform',
                      selectedIndex === index ? 'translate-x-1 opacity-100' : 'opacity-0'
                    ]"
                  />
                </div>
              </button>
            </template>
          </template>
        </div>

        <div class="px-4 py-2.5 border-t-2 border-[var(--comic-border)] bg-[var(--canvas-bg)] flex items-center justify-between text-xs font-mono font-bold text-[var(--ink-muted)]">
          <div class="flex items-center gap-3">
            <span class="flex items-center gap-1">
              <kbd class="px-1.5 py-0.5 rounded bg-[var(--surface-panel)] border border-[var(--comic-border)] text-[10px]">↑</kbd>
              <kbd class="px-1.5 py-0.5 rounded bg-[var(--surface-panel)] border border-[var(--comic-border)] text-[10px]">↓</kbd>
              {{ c.cmdKeyNavigate }}
            </span>
            <span class="flex items-center gap-1">
              <kbd class="px-1.5 py-0.5 rounded bg-[var(--surface-panel)] border border-[var(--comic-border)] text-[10px]">↵</kbd>
              {{ c.cmdKeySelect }}
            </span>
          </div>
          <span class="flex items-center gap-1">
            <kbd class="px-1.5 py-0.5 rounded bg-[var(--surface-panel)] border border-[var(--comic-border)] text-[10px]">ESC</kbd>
            {{ c.cmdKeyClose }}
          </span>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.palette-fade-enter-active,
.palette-fade-leave-active {
  transition: opacity 0.15s ease;
}
.palette-fade-enter-from,
.palette-fade-leave-to {
  opacity: 0;
}
.palette-fade-enter-active > div,
.palette-fade-leave-active > div {
  transition: transform 0.15s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.15s ease;
}
.palette-fade-enter-from > div,
.palette-fade-leave-to > div {
  transform: scale(0.97) translateY(-6px);
  opacity: 0;
}
</style>
