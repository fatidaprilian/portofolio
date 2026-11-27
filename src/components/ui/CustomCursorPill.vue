<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'

const pillRef = ref(null)
const label = ref('')
const isActive = ref(false)
const enabled = ref(false)

let xTo = null
let yTo = null

const onPointerMove = (e) => {
  if (!enabled.value || !xTo || !yTo) return
  xTo(e.clientX + 16)
  yTo(e.clientY + 18)
}

const onPointerOver = (e) => {
  if (!enabled.value) return
  const target = e.target instanceof Element ? e.target.closest('[data-cursor]') : null
  if (target) {
    const nextLabel = target.getAttribute('data-cursor') || ''
    if (nextLabel) {
      label.value = nextLabel
      isActive.value = true
      return
    }
  }
  isActive.value = false
}

const onPointerLeaveWindow = () => {
  isActive.value = false
}

onMounted(() => {
  if (typeof window === 'undefined') return
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!fine || reduced) return

  enabled.value = true
  if (pillRef.value) {
    xTo = gsap.quickTo(pillRef.value, 'x', { duration: 0.22, ease: 'power3.out' })
    yTo = gsap.quickTo(pillRef.value, 'y', { duration: 0.22, ease: 'power3.out' })
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true })
  document.addEventListener('pointerover', onPointerOver, { passive: true })
  document.addEventListener('mouseleave', onPointerLeaveWindow, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('pointermove', onPointerMove)
  document.removeEventListener('pointerover', onPointerOver)
  document.removeEventListener('mouseleave', onPointerLeaveWindow)
})
</script>

<template>
  <div
    v-if="enabled"
    ref="pillRef"
    aria-hidden="true"
    :class="[
      'fixed top-0 left-0 z-[360] pointer-events-none px-2.5 py-1 rounded-full border border-[var(--comic-border)] bg-[var(--ink-primary)] text-[var(--ink-inverse)] font-mono text-[10px] font-bold tracking-tight transition-opacity duration-150 will-change-transform hidden md:flex items-center gap-1.5',
      isActive ? 'opacity-95' : 'opacity-0'
    ]"
  >
    <span class="w-1.5 h-1.5 rounded-full bg-[var(--brand-coral)]" />
    <span>{{ label }}</span>
  </div>
</template>
