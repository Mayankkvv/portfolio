import { useEffect, useRef } from 'react'
import { installPointer } from './pointer'
import './atmosphere.css'

const random = Math.random

function star(width, height) {
  return {
    x: random() * width, y: random() * height,
    vx: (random() - .5) * .2, vy: (random() - .5) * .2,
    dx: 0, dy: 0, depth: .1 + random() * 4,
    radius: Math.floor(random() * 2) + .1,
    alpha: 0, brightness: Math.round(1 + random() * 6) / 10,
  }
}

export default function Atmosphere({ reduced, loading }) {
  const canvas = useRef(null)

  useEffect(() => {
    if (reduced || loading) return
    return installPointer()
  }, [reduced, loading])

  useEffect(() => {
    const surface = canvas.current
    const ctx = surface.getContext('2d')
    if (!ctx) return
    let width, height, stars, frame, last
    let x = 0, y = 0

    function draw(now) {
      const dt = Math.min(3, (now - last) * .06)
      last = now
      const ease = 1 - .98 ** dt
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = '#fff'
      for (const s of stars) {
        s.x += s.vx * dt
        s.y += s.vy * dt
        s.dx += (x * s.depth / 50 - s.dx) * ease
        s.dy += (y * s.depth / 50 - s.dy) * ease
        const px = s.x + s.dx, py = s.y + s.dy
        const edge = Math.min(px, py, width - px, height - py)
        if (edge < -s.radius) {
          Object.assign(s, star(width, height))
          continue
        }
        s.alpha = reduced ? s.brightness : Math.min(s.brightness, s.alpha + .02 * dt)
        ctx.globalAlpha = s.alpha * Math.max(0, Math.min(1, edge / 20))
        ctx.beginPath()
        ctx.arc(px, py, s.radius, 0, 2 * Math.PI)
        ctx.fill()
      }
      if (!reduced) frame = requestAnimationFrame(draw)
    }

    function resize() {
      cancelAnimationFrame(frame)
      width = innerWidth
      height = innerHeight
      const small = width <= 768
      const ratio = Math.min(devicePixelRatio, small ? 1.5 : 2)
      surface.width = width * ratio
      surface.height = height * ratio
      ctx.scale(ratio, ratio)
      stars = Array.from({ length: small ? 30 : 100 }, () => star(width, height))
      last = performance.now()
      draw(last)
    }
    function move(event) {
      if (event.pointerType !== 'mouse') return
      x = event.clientX - width / 2
      y = event.clientY - height / 2
    }
    function reset() { x = y = 0 }
    resize()
    window.addEventListener('resize', resize)
    if (!reduced) window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', reset)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', reset)
    }
  }, [reduced])

  return <canvas ref={canvas} className="starfield" aria-hidden="true" />
}
