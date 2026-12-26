import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ScrollStage({ children }) {
  const stage = useRef(null)

  useLayoutEffect(() => {
    const layer = stage.current
    const root = layer.closest('main')
    const ctx = gsap.context(() => {
      // The canvas moves independently of the model's rotation and key motion.
      const transitions = [
        ['#experience', 'top 90%', 'top 34%', -23, 1.08, 0.96],
        ['#experience', 'top 34%', 'top -6%', -43, 0.9, 0],
        ['#projects', 'top 92%', 'top 12%', 0, 1, 1],
        ['#projects .projects-grid', 'top 90%', 'top 26%', -32, 0.84, 0],
        ['#contact', 'top 80%', 'top 14%', 0, 1, 1],
      ]
      let previous = { yPercent: 0, scale: 1, opacity: 1 }
      for (const [trigger, start, end, yPercent, scale, opacity] of transitions) {
        const target = { yPercent, scale, opacity }
        gsap.fromTo(layer, previous, {
          ...target, immediateRender: false, ease: 'none',
          scrollTrigger: { trigger, start, end, scrub: true },
        })
        previous = target
      }

      ScrollTrigger.create({
        trigger: '#experience', start: 'top 40%', endTrigger: '#projects', end: 'top 60%',
        toggleClass: { targets: layer, className: "behind-content" },
      })
      ScrollTrigger.create({
        trigger: '.projects-grid', start: 'top 55%', endTrigger: '#contact', end: 'top 65%',
        toggleClass: { targets: layer, className: "behind-projects" },
      })

      for (const heading of root.querySelectorAll('.chapter')) {
        const content = heading.nextElementSibling
        if (!content || heading.closest('#contact, #projects')) continue
        gsap.to(heading, {
          scale: 0.76, opacity: 0, y: -30, ease: 'power1.in',
          scrollTrigger: { trigger: content, start: 'top 36%', end: 'top 13%', scrub: true },
        })
      }
      gsap.from('.timeline-track', {
        '--line': 0, ease: 'none',
        scrollTrigger: { trigger: '.timeline-track', start: 'top 78%', end: 'bottom 55%', scrub: true },
      })
    }, root)
    const refresh = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => {
      cancelAnimationFrame(refresh)
      ctx.revert()
    }
  }, [])

  return <div ref={stage} className="keyboard-stage">{children}</div>
}
