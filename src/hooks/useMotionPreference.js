import { useSyncExternalStore } from 'react'

const system = window.matchMedia('(prefers-reduced-motion: reduce)')
const key = 'portfolio-motion'
let override
try { override = localStorage.getItem(key) } catch { /* Storage may be blocked. */ }

function subscribe(update) {
  system.addEventListener('change', update)
  window.addEventListener(key, update)
  return () => {
    system.removeEventListener('change', update)
    window.removeEventListener(key, update)
  }
}

export function setReducedMotion(reduce) {
  override = reduce ? 'reduce' : 'full'
  try { localStorage.setItem(key, override) } catch { /* Keep the session preference. */ }
  window.dispatchEvent(new Event(key))
}

export default function useMotionPreference() {
  return useSyncExternalStore(subscribe, () => override ? override === 'reduce' : system.matches)
}
