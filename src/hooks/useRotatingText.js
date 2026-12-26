import useMotionPreference from './useMotionPreference'
import { useState, useEffect } from 'react'

function useRotatingText(words, intervalMs = 2000, paused = false) {
  const [index, setIndex] = useState(0)

  const reduced = useMotionPreference()
  useEffect(() => {
    if (reduced || paused) return
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length)
    }, intervalMs)
    return () => clearInterval(timer)
  }, [words, intervalMs, reduced, paused])

  return words[index]
}

export default useRotatingText