import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register ScrollTrigger once globally
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

/**
 * Returns true if the user prefers reduced motion
 */
export const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Common ease curves
 */
export const EASE_EXPO = 'power4.out'
export const EASE_SMOOTH = 'power2.out'
export const EASE_INOUT = 'power3.inOut'

export { gsap, ScrollTrigger }
