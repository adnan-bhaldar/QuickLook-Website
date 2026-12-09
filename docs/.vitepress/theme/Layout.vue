<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import { nextTick, onMounted, onUnmounted, provide } from 'vue'

const { Layout } = DefaultTheme
const { isDark } = useData()

// Lets CSS tighten the header once the page has moved
const onScroll = () => document.documentElement.classList.toggle('ql-scrolled', window.scrollY > 24)

// Tells the card under the pointer where the pointer is, for the soft highlight
const onPointerMove = (event: PointerEvent) => {
  const card = (event.target as Element).closest<HTMLElement>('.ql-card')
  if (!card) return
  const box = card.getBoundingClientRect()
  card.style.setProperty('--mx', `${event.clientX - box.left}px`)
  card.style.setProperty('--my', `${event.clientY - box.top}px`)
}

// Closing the phone menu when you tap outside it (or press Esc).
// VitePress keeps the open/closed state to itself, so we press its hamburger button for it.
const hamburger = () => document.querySelector<HTMLElement>('.VPNavBarHamburger')
const menuIsOpen = () => hamburger()?.getAttribute('aria-expanded') === 'true'

function onOutsideClick(event: MouseEvent) {
  if (!menuIsOpen()) return
  const target = event.target as Element
  // Taps inside the menu, and on the hamburger itself (which toggles), are left alone
  if (target.closest('.VPNavScreen, .VPNavBarHamburger')) return
  // Capture phase: stop the tap from also following a link on the page underneath
  event.preventDefault()
  event.stopPropagation()
  hamburger()?.click()
}

function onEscape(event: KeyboardEvent) {
  if (event.key === 'Escape' && menuIsOpen()) hamburger()?.click()
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  document.addEventListener('click', onOutsideClick, true)
  document.addEventListener('keydown', onEscape)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('pointermove', onPointerMove)
  document.removeEventListener('click', onOutsideClick, true)
  document.removeEventListener('keydown', onEscape)
})

// VitePress's theme switch calls this instead of flipping the theme instantly.
let switching = false

provide('toggle-appearance', async (event?: MouseEvent) => {
  if (switching) return

  const canAnimate =
    'startViewTransition' in document &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!canAnimate) {
    isDark.value = !isDark.value
    return
  }

  // Start the ring at the click. A keyboard "click" reports 0, so use the top right.
  const x = event?.clientX || window.innerWidth - 80
  const y = event?.clientY || 40
  // Distance to the farthest corner, plus the width of the soft edge
  const max = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 170

  const root = document.documentElement
  root.style.setProperty('--ql-x', `${x}px`)
  root.style.setProperty('--ql-y', `${y}px`)
  root.style.setProperty('--ql-max', `${max}px`)
  root.classList.add('ql-theme')

  // The glow that rides on the edge of the circle
  const ring = document.createElement('div')
  ring.className = 'ql-ring'
  ring.setAttribute('aria-hidden', 'true')
  document.body.append(ring)
  switching = true

  // The browser photographs the old theme, we switch, then CSS reveals the new one.
  const transition = (document as any).startViewTransition(async () => {
    isDark.value = !isDark.value
    await nextTick()
  })

  transition.finished.finally(() => {
    root.classList.remove('ql-theme')
    ring.remove()
    switching = false
  })
})
</script>

<template>
  <Layout />
</template>