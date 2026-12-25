<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, Send, Video } from 'lucide-vue-next'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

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

let copyTimer = null
let statusTimer = null
let mm = null

const copyEmailToClipboard = async () => {
  const email = props.profile?.contactActions?.emailValue
  if (!email) return
  try {
    await navigator.clipboard.writeText(email)
    emailCopied.value = true
    if (copyTimer) clearTimeout(copyTimer)
    copyTimer = window.setTimeout(() => {
      emailCopied.value = false
    }, 2500)
  } catch (err) {
    console.warn('Clipboard copy failed:', err)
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
  const senderName = formState.value.name.trim()
  const senderEmail = formState.value.email.trim()
  const senderMessage = formState.value.message.trim()

  const rawSubject = (props.c.mailtoSubject || '{name}').replace('{name}', senderName)
  const rawBody = (props.c.mailtoBodyTemplate || '{name}\n{email}\n\n{message}')
    .replace('{name}', senderName)
    .replace('{email}', senderEmail)
    .replace('{message}', senderMessage)

  window.location.href = `mailto:${email}?subject=${encodeURIComponent(rawSubject)}&body=${encodeURIComponent(rawBody)}`
  formStatus.value = 'mailto'
}

const handleFormSubmit = async () => {
  if (formStatus.value === 'sending') return
  if (!validateForm()) {
    formStatus.value = 'error'
    return
  }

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
          subject: (props.c.mailtoSubject || '{name}').replace('{name}', formState.value.name.trim())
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
        formState.value = { name: '', email: '', message: '' }
        fieldErrors.value = { name: '', email: '', message: '' }
      } else {
        formStatus.value = 'error'
      }
    } catch (err) {
      console.warn('Contact form submission failed:', err)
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
  if (sectionRef.value) {
    mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const blocks = sectionRef.value.querySelectorAll('[data-contact-reveal]')
      if (blocks.length) {
        gsap.from(blocks, {
          y: 14,
          duration: 0.42,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.value,
            start: 'top 84%',
            once: true,
            fastScrollEnd: true
          }
        })
      }
    })
  }
})

onUnmounted(() => {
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
        <h2 id="contact-heading" class="display-section">
          {{ c.contactTitle }}
        </h2>

        <p class="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed max-w-lg">
          {{ c.contactBody }}
        </p>

        <p class="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[var(--ink-muted)]">
          <MapPin class="w-4 h-4 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
          <span>{{ profile.location }}</span>
        </p>

        <!-- Consolidated Contact Channels List -->
        <ul class="w-full lg:max-w-md border-y border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
          <li class="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
            <a
              :href="`mailto:${profile.contactActions.emailValue}`"
              class="group flex items-center gap-3 text-[var(--ink-primary)] hover:text-[var(--accent-primary-text)] font-semibold text-sm transition-colors min-w-0 min-h-[44px]"
            >
              <Mail class="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)] shrink-0 transition-colors" aria-hidden="true" />
              <span class="break-all sm:truncate">{{ profile.contactActions.emailValue }}</span>
            </a>
            <button
              type="button"
              class="self-start sm:self-center min-h-[44px] px-3.5 py-1.5 rounded-full text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] border border-[var(--border-hairline)] transition-colors text-xs font-mono font-semibold flex items-center gap-1.5 shrink-0"
              @click="copyEmailToClipboard"
              :aria-label="c.contactCopyEmailAction"
            >
              <Check v-if="emailCopied" class="w-3.5 h-3.5 text-[var(--accent-verify-text)]" aria-hidden="true" />
              <Copy v-else class="w-3.5 h-3.5" aria-hidden="true" />
              <span>{{ emailCopied ? c.contactEmailCopied : c.contactCopyEmailAction }}</span>
            </button>
          </li>

          <li>
            <a
              :href="profile.contactActions.meetingUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="py-3.5 flex items-center justify-between gap-3 group hover:text-[var(--accent-primary-text)] transition-colors min-h-[44px]"
            >
              <div class="flex items-center gap-3">
                <Video class="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)] shrink-0 transition-colors" aria-hidden="true" />
                <div class="flex flex-col">
                  <span class="font-semibold text-sm text-[var(--ink-primary)] group-hover:text-[var(--accent-primary-text)] transition-colors">{{ profile.contactActions.meetingLabel }}</span>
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
              class="py-3.5 flex items-center justify-between gap-3 group hover:text-[var(--accent-primary-text)] transition-colors min-h-[44px]"
            >
              <div class="flex items-center gap-3">
                <Github class="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)] shrink-0 transition-colors" aria-hidden="true" />
                <span class="font-semibold text-sm text-[var(--ink-primary)] group-hover:text-[var(--accent-primary-text)] transition-colors">{{ c.contactGithubLabel }}</span>
              </div>
              <ArrowUpRight class="w-4 h-4 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
            </a>
          </li>

          <li>
            <a
              :href="`https://${profile.contactActions.linkedinValue}`"
              target="_blank"
              rel="noopener noreferrer"
              class="py-3.5 flex items-center justify-between gap-3 group hover:text-[var(--accent-primary-text)] transition-colors min-h-[44px]"
            >
              <div class="flex items-center gap-3">
                <Linkedin class="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)] shrink-0 transition-colors" aria-hidden="true" />
                <span class="font-semibold text-sm text-[var(--ink-primary)] group-hover:text-[var(--accent-primary-text)] transition-colors">{{ c.contactLinkedinLabel }}</span>
              </div>
              <ArrowUpRight class="w-4 h-4 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>

      <!-- Isolated Contact Form Surface -->
      <div data-contact-reveal class="lg:col-span-6 w-full">
        <form
          class="studio-panel p-4 sm:p-6 md:p-8 flex flex-col gap-4"
          novalidate
          @submit.prevent="handleFormSubmit"
        >
          <div class="border-b border-[var(--border-hairline)] pb-3">
            <h3 class="font-bold text-base text-[var(--ink-primary)]">
              {{ c.formTitle }}
            </h3>
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="form-name" class="font-semibold text-xs sm:text-sm text-[var(--ink-primary)]">{{ c.formName }}</label>
            <input
              id="form-name"
              v-model="formState.name"
              type="text"
              autocomplete="name"
              enterkeyhint="next"
              :aria-invalid="Boolean(fieldErrors.name)"
              :aria-describedby="fieldErrors.name ? 'form-name-error' : undefined"
              class="bg-[var(--canvas-bg)] border border-[var(--border-strong)] focus-visible:border-[var(--accent-focus)] focus-visible:ring-2 focus-visible:ring-[var(--accent-focus)] rounded-xl px-4 py-2.5 min-h-[44px] text-base md:text-sm text-[var(--ink-primary)] w-full font-medium transition-colors"
              required
            />
            <span v-if="fieldErrors.name" id="form-name-error" class="text-xs font-semibold text-[var(--accent-primary-text)]">
              {{ fieldErrors.name }}
            </span>
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="form-email" class="font-semibold text-xs sm:text-sm text-[var(--ink-primary)]">{{ c.formEmail }}</label>
            <input
              id="form-email"
              v-model="formState.email"
              type="email"
              inputmode="email"
              autocomplete="email"
              enterkeyhint="next"
              :aria-invalid="Boolean(fieldErrors.email)"
              :aria-describedby="fieldErrors.email ? 'form-email-error' : undefined"
              class="bg-[var(--canvas-bg)] border border-[var(--border-strong)] focus-visible:border-[var(--accent-focus)] focus-visible:ring-2 focus-visible:ring-[var(--accent-focus)] rounded-xl px-4 py-2.5 min-h-[44px] text-base md:text-sm text-[var(--ink-primary)] w-full font-medium transition-colors"
              required
            />
            <span v-if="fieldErrors.email" id="form-email-error" class="text-xs font-semibold text-[var(--accent-primary-text)]">
              {{ fieldErrors.email }}
            </span>
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="form-message" class="font-semibold text-xs sm:text-sm text-[var(--ink-primary)]">{{ c.formMessage }}</label>
            <textarea
              id="form-message"
              v-model="formState.message"
              rows="4"
              :aria-invalid="Boolean(fieldErrors.message)"
              :aria-describedby="fieldErrors.message ? 'form-message-error' : undefined"
              class="bg-[var(--canvas-bg)] border border-[var(--border-strong)] focus-visible:border-[var(--accent-focus)] focus-visible:ring-2 focus-visible:ring-[var(--accent-focus)] rounded-xl px-4 py-2.5 text-base md:text-sm text-[var(--ink-primary)] w-full font-medium resize-none transition-colors"
              required
            ></textarea>
            <span v-if="fieldErrors.message" id="form-message-error" class="text-xs font-semibold text-[var(--accent-primary-text)]">
              {{ fieldErrors.message }}
            </span>
          </div>

          <button
            type="submit"
            class="btn-studio-primary w-full py-3.5 min-h-[44px] text-sm sm:text-base mt-2"
            :disabled="formStatus === 'sending'"
            :aria-busy="formStatus === 'sending'"
          >
            <Send class="w-4 h-4" aria-hidden="true" />
            <span>{{ formStatus === 'sending' ? c.formSending : c.formSend }}</span>
          </button>

          <div
            v-if="formStatus === 'success'"
            class="p-3 rounded-xl border text-xs sm:text-sm font-semibold text-center"
            style="background: var(--status-success-bg); color: var(--status-success-text); border-color: var(--status-success-border);"
            role="status"
          >
            {{ c.formSuccess }}
          </div>
          <div
            v-if="formStatus === 'mailto'"
            class="p-3 rounded-xl border text-xs sm:text-sm font-semibold text-center"
            style="background: var(--status-warn-bg); color: var(--status-warn-text); border-color: var(--status-warn-border);"
            role="status"
          >
            {{ c.formMailtoNotice }}
          </div>
          <div
            v-if="formStatus === 'error'"
            class="p-3 rounded-xl border text-xs sm:text-sm font-semibold text-center"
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
