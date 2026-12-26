import gsap from 'gsap'
import { installReactions } from './reactions'

const clamp = gsap.utils.clamp
const lerp = (a, b, t) => a + (b - a) * t
const place = (x, y) => 'translate3d(' + x + 'px,' + y + 'px,0) translate(-50%,-50%)'

export function installPointer() {
  const media = matchMedia('(min-width:769px) and (hover:hover) and (pointer:fine)')
  const root = document.documentElement
  const ring = document.createElement('div')
  const dot = document.createElement('div')
  ring.className = 'elastic-ring'
  dot.className = 'elastic-dot'
  for (const el of [ring, dot]) el.setAttribute('aria-hidden', 'true')

  const pointer = { x: 0, y: 0 }
  const pos = { ...pointer }
  const spring = { duration: 1.5, ease: 'elastic.out(1, 0.5)' }
  const followX = gsap.quickTo(pos, 'x', spring)
  const followY = gsap.quickTo(pos, 'y', spring)
  let visible = false, target = null
  let wrapX, wrapY
  let width = 50, height = 50, radius = 25, stretch = 0
  const offsets = new Map()

  function translate(el, offset) {
    el.style.translate = offset.x + 'px ' + offset.y + 'px'
  }

  function focus(next) {
    if (next === target) return
    if (target) {
      const el = target
      const offset = offsets.get(el)
      gsap.to(offset, {
        x: 0, y: 0, duration: .7, ease: 'elastic.out(1, 0.35)',
        onUpdate: () => translate(el, offset),
        onComplete: () => {
          el.style.translate = offset.original
          offsets.delete(el)
        },
      })
    }
    if (!target) { wrapX = pos.x; wrapY = pos.y }
    target = next
    dot.hidden = !!target
    if (target) {
      if (!offsets.has(target)) offsets.set(target, { x: 0, y: 0, original: target.style.translate })
      gsap.killTweensOf(offsets.get(target))
    }
  }

  function draw() {
    if (!ring.isConnected || (target && !target.isConnected)) return refresh()
    let x = pos.x, y = pos.y, angle = 0
    if (target) {
      // Subtract our last translation so the moving button cannot chase itself.
      const rect = target.getBoundingClientRect()
      const offset = offsets.get(target)
      const cx = rect.left + rect.width / 2 - offset.x
      const cy = rect.top + rect.height / 2 - offset.y
      const dx = pointer.x - cx, dy = pointer.y - cy
      offset.x = lerp(offset.x, clamp(-12, 12, dx * .35), .25)
      offset.y = lerp(offset.y, clamp(-12, 12, dy * .35), .25)
      translate(target, offset)
      x = wrapX = lerp(wrapX, cx + offset.x + clamp(-10, 10, dx * .12), .2)
      y = wrapY = lerp(wrapY, cy + offset.y + clamp(-10, 10, dy * .12), .2)
      width = lerp(width, rect.width + 16, .2)
      height = lerp(height, rect.height + 16, .2)
      radius = lerp(radius, 12, .2)
      stretch *= .7
    } else {
      const dx = pointer.x - x, dy = pointer.y - y
      stretch = Math.min(.35, Math.hypot(dx, dy) * 1.2 / 735)
      angle = Math.atan2(dy, dx)
      width = lerp(width, 50 + stretch * 300, .4)
      height = lerp(height, 50, .4)
      radius = lerp(radius, 25, .4)
    }
    ring.style.width = width + 'px'
    ring.style.height = height + 'px'
    ring.style.borderRadius = radius + 'px'
    ring.style.transform = place(x, y) + ' rotate(' + angle + 'rad) scale(' + (1 + stretch) + ',' + (1 - stretch * 2) + ')'
  }

  function hide() {
    visible = false
    focus(null)
    gsap.ticker.remove(draw)
    ring.remove()
    dot.remove()
    delete root.dataset.elastic
  }

  function update(el) {
    if (!el || el.closest('input,textarea,select,[contenteditable=true],.loader-overlay')) return hide()
    // Native dialogs are rendered above every z-index on the page.
    const host = el.closest('dialog[open]') || document.body
    if (ring.parentElement !== host) host.append(ring, dot)
    if (!visible) {
      visible = true
      root.dataset.elastic = ''
      followX.tween.pause()
      followY.tween.pause()
      Object.assign(pos, pointer)
      gsap.ticker.add(draw)
    }
    dot.style.transform = place(pointer.x, pointer.y)
    const control = el.closest('a,button:not(:disabled),[role=button]')
    focus(control && !control.closest('.project-card') && control.offsetHeight <= 120 ? control : null)
    followX(pointer.x)
    followY(pointer.y)
  }

  function refresh() {
    if (visible) update(document.elementFromPoint(pointer.x, pointer.y))
  }
  function move(event) {
    if (!media.matches || event.pointerType !== 'mouse') {
      if (visible) hide()
      return
    }
    pointer.x = event.clientX
    pointer.y = event.clientY
    update(event.target)
  }

  const events = new AbortController()
  const options = { signal: events.signal, capture: true }
  window.addEventListener('pointermove', move, options)
  window.addEventListener('pointerover', move, options)
  window.addEventListener('scroll', refresh, options)
  window.addEventListener('blur', hide, { signal: events.signal })
  document.addEventListener('pointerleave', hide, options)
  document.addEventListener('toggle', refresh, options)
  media.addEventListener('change', hide, options)
  installReactions(media, events.signal)

  return () => {
    events.abort()
    hide()
    gsap.killTweensOf(pos)
    for (const [el, offset] of offsets) {
      gsap.killTweensOf(offset)
      el.style.translate = offset.original
    }
  }
}
