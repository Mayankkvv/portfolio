import useMotionPreference from '../hooks/useMotionPreference'
import { Component, lazy, Suspense, useEffect } from 'react'
import ScrollStage from '../animations/ScrollStage'
import '../styles/scroll.css'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { setSceneStatus, useSceneStatus } from '../keyboard/scene-health'
import { SKILLS } from '../keyboard/skills'
import Hero from '../components/Hero'
import About from '../components/About'
import Experience from '../components/Experience'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Timeline from '../components/Timeline'
import CodingProfiles from '../components/CodingProfiles'
import Achievements from '../components/Achievements'
import Contact from '../components/Contact'


const Keyboard = lazy(() => import('../keyboard/keyboard-scene'))

class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error) { console.warn("3D scene unavailable", error); setSceneStatus('failed') }
  render() { return this.state.failed ? null : this.props.children }
}

function Home({ loading }) {
  const reduced = useMotionPreference()
  const status = useSceneStatus()
  const ready = status === 'ready' && !reduced
  useEffect(() => {
    const scroll = reduced ? null : new Lenis({ autoRaf: true, anchors: true })
    const anchor = document.getElementById(window.location.hash.slice(1))
    let cancelled = false
    if (anchor) {
      // Wait for the display font and layout before resolving a deep link.
      document.fonts.ready.then(() => requestAnimationFrame(() => {
        if (cancelled || window.location.hash !== '#' + anchor.id) return
        if (scroll) {
          scroll.resize()
          // The page entrance transform temporarily shifts the measured anchor.
          scroll.scrollTo(anchor.id === 'skills' ? anchor.offsetTop : anchor, { immediate: true })
        } else anchor.scrollIntoView()
      }))
    }
    return () => {
      cancelled = true
      scroll?.destroy()
      setSceneStatus('idle')
    }
  }, [reduced])
  useEffect(() => {
    if (reduced || status !== 'idle') return
    const timeout = setTimeout(() => setSceneStatus('failed'), 20000)
    return () => clearTimeout(timeout)
  }, [reduced, status])
  return (
    <main className={!reduced && status !== 'failed' ? 'scene-ready' : ''}>
      {!reduced && status !== 'failed' &&
        <ScrollStage><SceneBoundary><Suspense fallback={null}><Keyboard loading={loading} maxDpr={1.75}/></Suspense></SceneBoundary></ScrollStage>}
      {!ready && <div className="key-preview" aria-hidden="true">{SKILLS.map(skill =>
        <img key={skill.name} src={skill.icon} alt="" style={{backgroundColor:skill.color}}/>
      )}</div>}
      <Hero loading={loading} />
      <Skills interactive={!reduced && status !== 'failed'} />
      <Experience />
      <About />
      <Projects />
      <Timeline />
      <CodingProfiles />
      <Achievements />
      <Contact />
    </main>
  )
}
export default Home
