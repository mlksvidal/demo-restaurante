/**
 * SmoothScrollProvider.tsx
 * Inicializa Lenis (smooth scroll) y lo sincroniza con el RAF de GSAP.
 * - Lenis RAF → ScrollTrigger.update en el mismo tick → sin doble RAF, sin jank
 * - Respeta prefers-reduced-motion: desactiva Lenis, usa scroll nativo
 * - Expone scrollTo para scroll programático (anchors suaves)
 *
 * Nota de diseño: `lenis` no se expone en contexto porque ningún consumidor
 * lo usa directamente — acceder a ref.current en render viola react-hooks/refs.
 * Solo se expone `scrollTo` (memoizado con useCallback, usa ref internamente).
 */

import { createContext, useContext, useEffect, useRef, useCallback, type ReactNode } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/gsap'

interface SmoothScrollContextValue {
  scrollTo: (target: string | number | HTMLElement, options?: { offset?: number }) => void
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
})

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    // Respetar prefers-reduced-motion — scroll nativo sin Lenis
    if (prefersReducedMotion()) {
      return
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    })

    lenisRef.current = lenis

    // Sincronizar Lenis con el ticker de GSAP (un solo RAF, sin jank)
    gsap.ticker.add((time: number) => {
      lenis.raf(time * 1000)
    })

    // GSAP ticker desactiva el lagSmoothing por default — Lenis lo maneja
    gsap.ticker.lagSmoothing(0)

    // Lenis actualiza ScrollTrigger en cada frame
    lenis.on('scroll', ScrollTrigger.update)

    return () => {
      lenis.destroy()
      lenisRef.current = null
      gsap.ticker.lagSmoothing(500, 33) // restaurar default al desmontar
    }
  }, [])

  /**
   * scrollTo — navega suave a un selector de anchor, posición numérica o elemento.
   * useCallback para estabilizar la referencia (evita re-renders innecesarios).
   * lenisRef se accede en el handler (event callback), no durante render — OK.
   */
  const scrollTo = useCallback(
    (target: string | number | HTMLElement, options?: { offset?: number }) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          offset: options?.offset ?? 0,
        })
      } else {
        // Fallback sin Lenis (reduced-motion o antes de montar)
        if (typeof target === 'string') {
          const el = document.querySelector(target)
          el?.scrollIntoView({ behavior: 'smooth' })
        } else if (typeof target === 'number') {
          window.scrollTo({ top: target, behavior: 'smooth' })
        } else {
          target.scrollIntoView({ behavior: 'smooth' })
        }
      }
    },
    [] // lenisRef es estable (objeto ref nunca cambia entre renders)
  )

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  )
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext)
}
