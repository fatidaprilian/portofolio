import { ref } from 'vue'
import Lenis from 'lenis'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const scrollProgress = ref(0)
const activeSection = ref('home')
const isScrolled = ref(false)
const prefersReducedMotion = ref(false)

let lenis = null
let motionCtx = null
let mediaQuery = null
let resizeRaf = null
let focusTimer = null
let lockCount = 0
let lastInnerWidth = 0
let isActive = false
let trackedSections = ['home', 'about', 'works', 'skills', 'experience', 'contact']

const isTouchOnly = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: none) and (pointer: coarse)').matches

const updateNativeMetrics = () => {
  if (typeof window === 'undefined') return
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  const y = window.scrollY || window.pageYOffset || 0
  scrollProgress.value = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0
  isScrolled.value = y > 24
}

const lenisTicker = (time) => {
  if (lenis) lenis.raf(time * 1000)
}

const teardownMotionEngine = () => {
  if (motionCtx) {
    motionCtx.revert()
    motionCtx = null
  }
  if (lenis) {
    lenis.destroy()
    lenis = null
  }
  gsap.ticker.remove(lenisTicker)
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', updateNativeMetrics)
    window.removeEventListener('scroll', ScrollTrigger.update)
  }
}

const buildScrollWatchers = () => {
  if (motionCtx) {
    motionCtx.revert()
    motionCtx = null
  }

  motionCtx = gsap.context(() => {
    trackedSections.forEach((secId) => {
      const el = document.getElementById(secId)
      if (!el) return
      ScrollTrigger.create({
        trigger: el,
        start: 'top 42%',
        end: 'bottom 42%',
        onEnter: () => {
          activeSection.value = secId
        },
        onEnterBack: () => {
          activeSection.value = secId
        }
      })
    })
  })
}

const setupMotionEngine = () => {
  teardownMotionEngine()

  if (typeof window === 'undefined') return

  if (prefersReducedMotion.value || isTouchOnly()) {
    window.addEventListener('scroll', updateNativeMetrics, { passive: true })
    window.addEventListener('scroll', ScrollTrigger.update, { passive: true })
    updateNativeMetrics()
    buildScrollWatchers()
    return
  }

  lenis = new Lenis({
    lerp: 0.11,
    smoothWheel: true,
    wheelMultiplier: 0.95,
    autoRaf: false
  })

  lenis.on('scroll', ({ scroll, limit }) => {
    ScrollTrigger.update()
    scrollProgress.value = limit > 0 ? Math.min(1, Math.max(0, scroll / limit)) : 0
    isScrolled.value = scroll > 24
  })

  gsap.ticker.add(lenisTicker)
  gsap.ticker.lagSmoothing(0)
  // Keep ScrollTrigger synced on programmatic window.scrollTo jumps too.
  window.addEventListener('scroll', ScrollTrigger.update, { passive: true })

  if (lockCount > 0) {
    lenis.stop()
  }

  buildScrollWatchers()
}

const onMotionPreferenceChange = (e) => {
  prefersReducedMotion.value = Boolean(e.matches)
  setupMotionEngine()
  ScrollTrigger.refresh()
}

const onWindowResize = () => {
  if (resizeRaf) cancelAnimationFrame(resizeRaf)
  resizeRaf = requestAnimationFrame(() => {
    const nextWidth = typeof window !== 'undefined' ? window.innerWidth : 0
    if (Math.abs(nextWidth - lastInnerWidth) >= 2) {
      lastInnerWidth = nextWidth
      ScrollTrigger.refresh()
    }
    updateNativeMetrics()
  })
}

export function useScrollMotion() {
  const initScrollMotion = (sectionIds = trackedSections) => {
    trackedSections = sectionIds
    if (typeof window === 'undefined') return

    isActive = true
    lastInnerWidth = window.innerWidth
    ScrollTrigger.config({ ignoreMobileResize: true })

    mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    prefersReducedMotion.value = mediaQuery.matches
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', onMotionPreferenceChange)
    } else {
      mediaQuery.addListener(onMotionPreferenceChange)
    }

    window.addEventListener('resize', onWindowResize, { passive: true })
    setupMotionEngine()

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (isActive) ScrollTrigger.refresh()
      })
    }
  }

  const refreshScrollTriggers = () => {
    if (typeof window === 'undefined' || !isActive) return
    requestAnimationFrame(() => {
      if (isActive) ScrollTrigger.refresh()
    })
  }

  const scrollToSection = (id) => {
    if (typeof document === 'undefined') return
    activeSection.value = id
    const target = document.getElementById(id)
    if (!target) return

    if (lenis && !prefersReducedMotion.value) {
      lenis.scrollTo(target, { offset: -76, duration: 1.0 })
    } else {
      const targetTop = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 76)
      window.scrollTo({
        top: targetTop,
        behavior: prefersReducedMotion.value ? 'auto' : 'smooth'
      })
    }

    if (focusTimer) clearTimeout(focusTimer)
    focusTimer = window.setTimeout(() => {
      const heading = target.querySelector('h1, h2')
      if (heading) {
        heading.setAttribute('tabindex', '-1')
        heading.focus({ preventScroll: true })
      }
    }, prefersReducedMotion.value ? 50 : 420)
  }

  const scrollToTop = () => {
    if (typeof window === 'undefined') return
    activeSection.value = 'home'
    if (lenis && !prefersReducedMotion.value) {
      lenis.scrollTo(0, { duration: 0.9 })
    } else {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion.value ? 'auto' : 'smooth'
      })
    }
  }

  // Reference-counted scroll lock prevents overlapping modals from unlocking prematurely.
  const lockScroll = () => {
    lockCount += 1
    if (lockCount === 1 && typeof document !== 'undefined') {
      document.documentElement.style.overflow = 'hidden'
      if (lenis) lenis.stop()
    }
  }

  const unlockScroll = () => {
    lockCount = Math.max(0, lockCount - 1)
    if (lockCount === 0 && typeof document !== 'undefined') {
      document.documentElement.style.overflow = ''
      if (lenis) lenis.start()
    }
  }

  const destroyScrollMotion = () => {
    isActive = false
    teardownMotionEngine()
    lockCount = 0
    if (typeof document !== 'undefined') {
      document.documentElement.style.overflow = ''
    }
    if (focusTimer) {
      clearTimeout(focusTimer)
      focusTimer = null
    }
    if (resizeRaf) {
      cancelAnimationFrame(resizeRaf)
      resizeRaf = null
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', onWindowResize)
    }
    if (mediaQuery) {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', onMotionPreferenceChange)
      } else {
        mediaQuery.removeListener(onMotionPreferenceChange)
      }
      mediaQuery = null
    }
  }

  return {
    scrollProgress,
    activeSection,
    isScrolled,
    prefersReducedMotion,
    initScrollMotion,
    scrollToSection,
    scrollToTop,
    lockScroll,
    unlockScroll,
    refreshScrollTriggers,
    destroyScrollMotion
  }
}
