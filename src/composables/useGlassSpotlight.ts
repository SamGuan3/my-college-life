import { onMounted, onUnmounted } from 'vue'

/**
 * Lightweight mouse-tracking spotlight for Liquid Glass cards and ambient refraction.
 * Automatically skipped on touch devices or when prefers-reduced-motion is enabled.
 */
export function useGlassSpotlight() {
  let rafId: number | null = null
  let lastX = -999
  let lastY = -999

  const updatePointer = () => {
    rafId = null
    document.documentElement.style.setProperty('--cursor-x', `${lastX}px`)
    document.documentElement.style.setProperty('--cursor-y', `${lastY}px`)
  }

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    lastX = event.clientX
    lastY = event.clientY
    if (rafId === null) {
      rafId = window.requestAnimationFrame(updatePointer)
    }

    const target = event.target as HTMLElement | null
    const card = target?.closest<HTMLElement>('.liquid-glass-hover')
    if (card) {
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`)
      card.style.setProperty('--my', `${event.clientY - rect.top}px`)
    }
  }

  onMounted(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (prefersReduced || !finePointer) return
    window.addEventListener('pointermove', onPointerMove, { passive: true })
  })

  onUnmounted(() => {
    window.removeEventListener('pointermove', onPointerMove)
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId)
    }
  })
}
