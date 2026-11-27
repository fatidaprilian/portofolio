<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { Mail, Github, Linkedin, Copy, Check, Clock, Video, ArrowUpRight, Send } from 'lucide-vue-next'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { spawnInkBurst } from '../../composables/useInkBurst'
import { useTactileSound } from '../../composables/useTactileSound'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps({
  c: { type: Object, required: true },
  profile: { type: Object, required: true }
})

const sectionRef = ref(null)
const formState = ref({ name: '', email: '', message: '' })
const fieldErrors = ref({ name: '', email: '', message: '' })
const formStatus = ref(null) // 'sending' | 'success' | 'mailto' | 'error'
const emailCopied = ref(false)
const currentTimeJakarta = ref('')
const jakartaAvailabilityMode = ref('active') // 'active' | 'evening' | 'offline'

const { playClick, playSuccess } = useTactileSound()

let clockTimer = null
let copyTimer = null
let statusTimer = null
let mm = null

const updateJakartaTime = () => {
  try {
    const now = new Date()
    currentTimeJakarta.value = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(now)

    const jakartaParts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Jakarta',
      weekday: 'short',
      hour: 'numeric',
      hour12: false
    }).formatToParts(now)

    const weekday = jakartaParts.find((p) => p.type === 'weekday')?.value || 'Mon'
    const hourNum = Number(jakartaParts.find((p) => p.type === 'hour')?.value || '12') % 24
    const isSunday = weekday === 'Sun'

    if (isSunday || hourNum < 8 || hourNum >= 22) {
      jakartaAvailabilityMode.value = 'offline'
    } else if (hourNum >= 18) {
      jakartaAvailabilityMode.value = 'evening'
    } else {
      jakartaAvailabilityMode.value = 'active'
    }
  } catch (_) {
    currentTimeJakarta.value = 'UTC+7'
    jakartaAvailabilityMode.value = 'active'
  }
}

const availabilityHint = computed(() => {
  if (jakartaAvailabilityMode.value === 'active') return props.c.contactHoursActive
  if (jakartaAvailabilityMode.value === 'evening') return props.c.contactHoursEvening
  return props.c.contactHoursOffline
})

const availabilityBadge = computed(() => {
  if (jakartaAvailabilityMode.value === 'active') {
    return {
      text: props.c.contactStatusBadgeActive,
      bg: 'var(--status-success-bg)',
      fg: 'var(--status-success-text)',
      border: 'var(--status-success-border)'
    }
  }
  if (jakartaAvailabilityMode.value === 'evening') {
    return {
      text: props.c.contactStatusBadgeEvening,
      bg: 'var(--status-warn-bg)',
      fg: 'var(--status-warn-text)',
      border: 'var(--status-warn-border)'
    }
  }
  return {
    text: props.c.contactStatusBadgeOffline,
    bg: 'var(--surface-panel)',
    fg: 'var(--ink-muted)',
    border: 'var(--comic-border)'
  }
})

const copyEmailToClipboard = async (event) => {
  const email = props.profile?.contactActions?.emailValue
  if (!email) return
  if (event) spawnInkBurst(event)
  try {
    await navigator.clipboard.writeText(email)
    emailCopied.value = true
    playSuccess()
    if (copyTimer) clearTimeout(copyTimer)
    copyTimer = window.setTimeout(() => {
      emailCopied.value = false
    }, 2500)
  } catch (_) {
    playClick()
  }
}

const validateForm = () => {
  const nextErrors = { name: '', email: '', message: '' }
  const name = formState.value.name.trim()
  const email = formState.value.email.trim()
  const message = formState.value.message.trim()

  if (!name) nextErrors.name = props.c.contactFieldRequired
  if (!email) nextErrors.email = props.c.contactFieldRequired
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = props.c.contactEmailInvalid
  if (!message) nextErrors.message = props.c.contactFieldRequired

  fieldErrors.value = nextErrors
  return !nextErrors.name && !nextErrors.email && !nextErrors.message
}

const scheduleStatusClear = () => {
  if (statusTimer) clearTimeout(statusTimer)
  statusTimer = window.setTimeout(() => {
    formStatus.value = null
  }, 5000)
}

const fallbackToMailto = () => {
  const email = props.profile?.contactActions?.emailValue || ''
  const subject = encodeURIComponent(`Inquiry from ${formState.value.name.trim()}`)
  const body = encodeURIComponent(
    `Name: ${formState.value.name.trim()}\nEmail: ${formState.value.email.trim()}\n\nMessage:\n${formState.value.message.trim()}`
  )
  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
  formStatus.value = 'mailto'
}

const handleFormSubmit = async (event) => {
  if (event) spawnInkBurst(event)
  if (!validateForm()) {
    playClick()
    formStatus.value = 'error'
    return
  }

  playClick()
  formStatus.value = 'sending'
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

  if (accessKey && accessKey.trim() !== '') {
    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), 10000)

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: accessKey,
          name: formState.value.name.trim(),
          email: formState.value.email.trim(),
          message: formState.value.message.trim(),
          subject: `Portfolio Contact from ${formState.value.name.trim()}`
        })
      })

      if (!response.ok) {
        formStatus.value = 'error'
        scheduleStatusClear()
        return
      }

      const result = await response.json()
      if (result.success) {
        formStatus.value = 'success'
        playSuccess()
        formState.value = { name: '', email: '', message: '' }
        fieldErrors.value = { name: '', email: '', message: '' }
      } else {
        formStatus.value = 'error'
      }
    } catch (_) {
      formStatus.value = 'error'
    } finally {
      clearTimeout(timeoutId)
    }
  } else {
    fallbackToMailto()
  }

  scheduleStatusClear()
}

onMounted(() => {
  updateJakartaTime()
  clockTimer = window.setInterval(updateJakartaTime, 1000)

  if (sectionRef.value) {
    mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const blocks = sectionRef.value.querySelectorAll('[data-contact-reveal]')
      if (blocks.length) {
        gsap.from(blocks, {
          y: 16,
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.value,
            start: 'top 80%',
            once: true
          }
        })
      }
    })
  }
})

onUnmounted(() => {
  if (clockTimer) clearInterval(clockTimer)
  if (copyTimer) clearTimeout(copyTimer)
  if (statusTimer) clearTimeout(statusTimer)
  if (mm) {
    mm.revert()
    mm = null
  }
})
</script>

<template>
  <section id="contact" ref="sectionRef" class="section-container" aria-labelledby="contact-heading">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      <div data-contact-reveal class="lg:col-span-6 flex flex-col gap-6">
        <div class="flex items-baseline gap-3">
          <span class="fraunces-accent text-2xl sm:text-3xl text-[var(--brand-coral-text)]" aria-hidden="true">06</span>
          <h2 id="contact-heading" class="display-section">
            <span>{{ c.contactHeadingLead }}</span><br />
            <span class="fraunces-accent text-[var(--brand-coral-text)]">{{ c.contactHeadingAccent }}</span>
          </h2>
        </div>

        <p class="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed max-w-lg">
          {{ c.contactBody }}
        </p>

        <!-- Realistic Jakarta Timezone & Working Hours Status -->
        <div class="flex flex-col gap-2 max-w-md py-3.5 px-4 rounded-xl bg-[var(--surface-subtle)] border border-[var(--comic-border)]">
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <Clock class="w-4 h-4 text-[var(--brand-coral)] shrink-0" aria-hidden="true" />
              <div class="flex flex-col">
                <span class="text-xs font-bold text-[var(--ink-muted)]">{{ c.contactLocation }}</span>
                <span class="font-mono text-sm font-bold tabular-nums text-[var(--ink-primary)]">{{ currentTimeJakarta }} WIB</span>
              </div>
            </div>
            <span
              class="font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full border shrink-0"
              :style="{
                background: availabilityBadge.bg,
                color: availabilityBadge.fg,
                borderColor: availabilityBadge.border
              }"
            >
              {{ availabilityBadge.text }}
            </span>
          </div>
          <p class="text-xs font-medium text-[var(--ink-muted)] pl-7">
            {{ availabilityHint }}
          </p>
        </div>

        <!-- Consolidated Contact Channels List -->
        <ul class="max-w-md border-y border-[var(--comic-border)] divide-y divide-[var(--comic-border)]/20">
          <li class="py-3.5 flex items-center justify-between gap-2">
            <a
              :href="`mailto:${profile.contactActions.emailValue}`"
              class="flex items-center gap-3 text-[var(--ink-primary)] hover:text-[var(--brand-coral-text)] font-bold text-sm transition-colors truncate min-h-[44px]"
              :data-cursor="c.cursorOpenLink"
            >
              <Mail class="w-4 h-4 text-[var(--brand-coral)] shrink-0" aria-hidden="true" />
              <span class="truncate">{{ profile.contactActions.emailValue }}</span>
            </a>
            <button
              type="button"
              class="min-h-[38px] px-3 py-1.5 rounded-lg text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] border border-[var(--comic-border)] transition-colors text-xs font-mono font-bold flex items-center gap-1.5 shrink-0"
              :data-cursor="c.cursorCopy"
              @click="copyEmailToClipboard($event)"
              :aria-label="c.contactCopyEmailAction"
            >
              <Check v-if="emailCopied" class="w-3.5 h-3.5 text-[var(--brand-mint-text)]" aria-hidden="true" />
              <Copy v-else class="w-3.5 h-3.5" aria-hidden="true" />
              <span>{{ emailCopied ? c.contactEmailCopied : c.contactCopyEmailAction }}</span>
            </button>
          </li>

          <li>
            <a
              :href="profile.contactActions.meetingUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="py-3.5 flex items-center justify-between gap-3 group hover:text-[var(--brand-coral-text)] transition-colors min-h-[44px]"
              :data-cursor="c.cursorOpenLink"
            >
              <div class="flex items-center gap-3">
                <Video class="w-4 h-4 text-[var(--brand-mint-text)] shrink-0" aria-hidden="true" />
                <div class="flex flex-col">
                  <span class="font-bold text-sm text-[var(--ink-primary)] group-hover:text-[var(--brand-coral-text)] transition-colors">{{ profile.contactActions.meetingLabel }}</span>
                  <span class="text-xs text-[var(--ink-muted)]">{{ c.contactMeetingSub }}</span>
                </div>
              </div>
              <ArrowUpRight class="w-4 h-4 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
            </a>
          </li>

          <li>
            <a
              :href="`https://${profile.contactActions.githubValue}`"
              target="_blank"
              rel="noopener noreferrer"
              class="py-3.5 flex items-center justify-between gap-3 group hover:text-[var(--brand-coral-text)] transition-colors min-h-[44px]"
              :data-cursor="c.cursorOpenLink"
            >
              <div class="flex items-center gap-3">
                <Github class="w-4 h-4 text-[var(--ink-primary)] shrink-0" aria-hidden="true" />
                <span class="font-bold text-sm text-[var(--ink-primary)] group-hover:text-[var(--brand-coral-text)] transition-colors">{{ c.contactGithubLabel }}</span>
              </div>
              <ArrowUpRight class="w-4 h-4 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
            </a>
          </li>

          <li>
            <a
              :href="`https://${profile.contactActions.linkedinValue}`"
              target="_blank"
              rel="noopener noreferrer"
              class="py-3.5 flex items-center justify-between gap-3 group hover:text-[var(--brand-coral-text)] transition-colors min-h-[44px]"
              :data-cursor="c.cursorOpenLink"
            >
              <div class="flex items-center gap-3">
                <Linkedin class="w-4 h-4 text-[var(--brand-sky)] shrink-0" aria-hidden="true" />
                <span class="font-bold text-sm text-[var(--ink-primary)] group-hover:text-[var(--brand-coral-text)] transition-colors">{{ c.contactLinkedinLabel }}</span>
              </div>
              <ArrowUpRight class="w-4 h-4 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>

      <!-- Isolated Contact Form Surface -->
      <div data-contact-reveal class="lg:col-span-6 w-full">
        <form
          class="comic-panel p-6 sm:p-8 bg-[var(--surface-panel)] border-[1.5px] border-[var(--comic-border)] shadow-comic flex flex-col gap-4"
          novalidate
          @submit.prevent="handleFormSubmit"
        >
          <div class="border-b border-[var(--comic-border)]/20 pb-3">
            <h3 class="font-black text-base text-[var(--ink-primary)]">
              {{ c.formTitle }}
            </h3>
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="form-name" class="font-bold text-xs sm:text-sm text-[var(--ink-primary)]">{{ c.formName }}</label>
            <input
              id="form-name"
              v-model="formState.name"
              type="text"
              autocomplete="name"
              :aria-invalid="Boolean(fieldErrors.name)"
              :aria-describedby="fieldErrors.name ? 'form-name-error' : undefined"
              class="bg-[var(--canvas-bg)] border-[1.5px] border-[var(--comic-border)] focus-visible:border-[var(--brand-coral)] focus-visible:ring-2 focus-visible:ring-[var(--brand-coral)] rounded-xl px-4 py-2.5 text-[var(--ink-primary)] w-full font-medium transition-colors"
              required
            />
            <span v-if="fieldErrors.name" id="form-name-error" class="text-xs font-semibold text-[var(--brand-coral-text)]">
              {{ fieldErrors.name }}
            </span>
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="form-email" class="font-bold text-xs sm:text-sm text-[var(--ink-primary)]">{{ c.formEmail }}</label>
            <input
              id="form-email"
              v-model="formState.email"
              type="email"
              autocomplete="email"
              :aria-invalid="Boolean(fieldErrors.email)"
              :aria-describedby="fieldErrors.email ? 'form-email-error' : undefined"
              class="bg-[var(--canvas-bg)] border-[1.5px] border-[var(--comic-border)] focus-visible:border-[var(--brand-coral)] focus-visible:ring-2 focus-visible:ring-[var(--brand-coral)] rounded-xl px-4 py-2.5 text-[var(--ink-primary)] w-full font-medium transition-colors"
              required
            />
            <span v-if="fieldErrors.email" id="form-email-error" class="text-xs font-semibold text-[var(--brand-coral-text)]">
              {{ fieldErrors.email }}
            </span>
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="form-message" class="font-bold text-xs sm:text-sm text-[var(--ink-primary)]">{{ c.formMessage }}</label>
            <textarea
              id="form-message"
              v-model="formState.message"
              rows="4"
              :aria-invalid="Boolean(fieldErrors.message)"
              :aria-describedby="fieldErrors.message ? 'form-message-error' : undefined"
              class="bg-[var(--canvas-bg)] border-[1.5px] border-[var(--comic-border)] focus-visible:border-[var(--brand-coral)] focus-visible:ring-2 focus-visible:ring-[var(--brand-coral)] rounded-xl px-4 py-2.5 text-[var(--ink-primary)] w-full font-medium resize-none transition-colors"
              required
            ></textarea>
            <span v-if="fieldErrors.message" id="form-message-error" class="text-xs font-semibold text-[var(--brand-coral-text)]">
              {{ fieldErrors.message }}
            </span>
          </div>

          <button
            type="submit"
            class="btn-comic-primary w-full py-3.5 min-h-[44px] text-sm sm:text-base mt-2"
            :disabled="formStatus === 'sending'"
            :aria-busy="formStatus === 'sending'"
          >
            <Send class="w-4 h-4" aria-hidden="true" />
            <span>{{ formStatus === 'sending' ? c.formSending : c.formSend }}</span>
          </button>

          <div
            v-if="formStatus === 'success'"
            class="p-3 rounded-xl border text-xs sm:text-sm font-bold text-center"
            style="background: var(--status-success-bg); color: var(--status-success-text); border-color: var(--status-success-border);"
            role="status"
          >
            {{ c.formSuccess }}
          </div>
          <div
            v-if="formStatus === 'mailto'"
            class="p-3 rounded-xl border text-xs sm:text-sm font-bold text-center"
            style="background: var(--status-warn-bg); color: var(--status-warn-text); border-color: var(--status-warn-border);"
            role="status"
          >
            {{ c.formMailtoNotice }}
          </div>
          <div
            v-if="formStatus === 'error'"
            class="p-3 rounded-xl border text-xs sm:text-sm font-bold text-center"
            style="background: var(--status-error-bg); color: var(--status-error-text); border-color: var(--status-error-border);"
            role="alert"
          >
            {{ fieldErrors.name || fieldErrors.email || fieldErrors.message ? c.contactValidationError : c.formError }}
          </div>
        </form>
      </div>
    </div>
  </section>
</template>
