import type { Router } from 'vitepress'

// Smooth page changes using the browser's View Transitions API.
// Browsers without it simply change page as before.
export function setupPageTransitions(router: Router) {
  if (typeof document === 'undefined') return

  router.onAfterPageLoad = (href: string) => {
    const doc = document as any
    const samePage = new URL(href, location.origin).pathname === router.route.path
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Skip the first load, in-page anchor jumps and reduced motion.
    if (!router.route.component || samePage || reduced || !doc.startViewTransition) return

    return new Promise<void>((resolve) => {
      doc.startViewTransition(async () => {
        resolve() // let VitePress swap the page content now
        await new Promise((done) => setTimeout(done, 0)) // wait for Vue to draw it
      })
    })
  }
}
