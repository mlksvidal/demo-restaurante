/**
 * gsap.ts — configuración centralizada de GSAP
 * Registra plugins y exporta utilidades de easing.
 * Importar este módulo ANTES de usar ScrollTrigger en cualquier componente.
 */

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Registrar plugins una sola vez
gsap.registerPlugin(ScrollTrigger)

// Easings del sistema Inkbrand (idénticos a las CSS vars)
export const ease = {
  smooth:  'cubic-bezier(0.16, 1, 0.3, 1)',
  organic: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const

// Duraciones base de Tierral (mood contemplativo — más lentas que Inkbrand base)
export const dur = {
  fast:    0.2,  // hover rápido
  mid:     0.35, // transiciones de estado
  reveal:  0.9,  // hero reveal (Tierral: +180ms vs Inkbrand 720ms)
  scroll:  0.7,  // scroll entrance
  stagger: 0.06, // delay entre items en cascade
} as const

/**
 * Detecta si el usuario prefiere movimiento reducido.
 * Usarlo en componentes para saltar animaciones GSAP.
 */
export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Helper para scroll-driven reveal (fadeInUp + clip-path).
 * Uso: gsapReveal(elementos, { stagger: 0.06 })
 */
export function gsapReveal(
  targets: gsap.TweenTarget,
  options?: {
    stagger?: number
    delay?: number
    scrollTrigger?: ScrollTrigger.Vars
  }
) {
  if (prefersReducedMotion()) {
    // En reduced-motion simplemente hacemos los elementos visibles
    gsap.set(targets, { opacity: 1, y: 0, clipPath: 'none' })
    return
  }

  return gsap.fromTo(
    targets,
    { opacity: 0, y: 16 },
    {
      opacity: 1,
      y: 0,
      duration: dur.scroll,
      ease: ease.smooth,
      stagger: options?.stagger ?? dur.stagger,
      delay: options?.delay ?? 0,
      scrollTrigger: options?.scrollTrigger,
    }
  )
}

export { gsap, ScrollTrigger }
