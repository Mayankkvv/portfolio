import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { SlowMo } from 'gsap/EasePack'
import { useSceneStatus } from '../keyboard/scene-health'
import './Loader.css'

gsap.registerPlugin(SlowMo)
const ease = [0.76, 0, 0.24, 1]

export default function Loader({ onComplete }) {
  const status = useSceneStatus()
  const [percent, setPercent] = useState(0)
  const tween = useRef(null)

  useEffect(() => {
    // Timed progress masks scene preparation, with a bounded wait on slow GPUs.
    const progress = { value: 0 }
    const animation = gsap.to(progress, {
      value: 100,
      duration: 2.5,
      ease: 'slow(0.7,0.7,false)',
      onUpdate: () => setPercent(Math.floor(progress.value / 5) * 5),
      onComplete: () => setPercent(100),
    })
    tween.current = animation
    return () => { animation.kill() }
  }, [])

  useEffect(() => {
    if (status === 'ready' || status === 'failed') {
      // Finish quickly on a warm cache, keeping the final steps visible.
      const animation = tween.current
      animation.timeScale(Math.max(1, (animation.duration() - animation.time()) / 0.3))
    }
  }, [status])

  useEffect(() => {
    if (percent === 100) onComplete()
  }, [percent, onComplete])

  return (
    <motion.div className="loader-overlay" style={{ "--progress": percent + "%" }} data-lenis-prevent=""
      initial={{ y: 0 }} exit={{ y: '-100%' }}
      transition={{ duration: 0.8, ease, delay: 0.2 }}>
      <motion.div className="loader-line"
        initial={{ opacity: 0 }} animate={{ opacity: 0.75 }}
        transition={{ duration: 1, delay: 0.2 }}>
        <span className="loader-brand" aria-hidden="true"><span>{'{'}</span>MK<span>{'}'}</span></span>
        <span className="loader-percent" role="progressbar" aria-label="Loading Mayank Kumar’s portfolio"
          aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
          {percent} %
        </span>
      </motion.div>
      <svg viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
        <motion.path initial={{ d: 'M0 0 L100 0 Q50 300 0 0 Z' }}
          exit={{ d: 'M0 0 L100 0 Q50 0 0 0 Z' }}
          transition={{ duration: 0.7, ease, delay: 0.3 }} />
      </svg>
    </motion.div>
  )
}
