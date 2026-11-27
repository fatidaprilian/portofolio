import { ref } from 'vue'

const STORAGE_KEY = 'portfolio-sound'
const soundEnabled = ref(false)
let audioCtx = null
let initialized = false

const loadPreference = () => {
  if (initialized || typeof window === 'undefined') return
  initialized = true
  try {
    soundEnabled.value = localStorage.getItem(STORAGE_KEY) === 'on'
  } catch (_) {
    soundEnabled.value = false
  }
}

const getAudioContext = () => {
  if (typeof window === 'undefined') return null
  const Ctx = window.AudioContext || window.webkitAudioContext
  if (!Ctx) return null
  if (!audioCtx) {
    audioCtx = new Ctx()
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

export function useTactileSound() {
  loadPreference()

  const playClick = () => {
    if (!soundEnabled.value) return
    try {
      const ctx = getAudioContext()
      if (!ctx) return
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'triangle'
      osc.frequency.setValueAtTime(640, now)
      osc.frequency.exponentialRampToValueAtTime(190, now + 0.018)

      gain.gain.setValueAtTime(0.055, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.02)

      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.022)
    } catch (_) {}
  }

  const playSuccess = () => {
    if (!soundEnabled.value) return
    try {
      const ctx = getAudioContext()
      if (!ctx) return
      const now = ctx.currentTime
      const notes = [523.25, 659.25]
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        const start = now + idx * 0.055

        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq, start)

        gain.gain.setValueAtTime(0.045, start)
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.09)

        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(start)
        osc.stop(start + 0.095)
      })
    } catch (_) {}
  }

  const playTransition = () => {
    if (!soundEnabled.value) return
    try {
      const ctx = getAudioContext()
      if (!ctx) return
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(280, now)
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.065)

      gain.gain.setValueAtTime(0.035, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07)

      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.075)
    } catch (_) {}
  }

  const toggleSound = () => {
    soundEnabled.value = !soundEnabled.value
    try {
      localStorage.setItem(STORAGE_KEY, soundEnabled.value ? 'on' : 'off')
    } catch (_) {}
    if (soundEnabled.value) playSuccess()
    return soundEnabled.value
  }

  return {
    soundEnabled,
    toggleSound,
    playClick,
    playSuccess,
    playTransition
  }
}
