import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useIsPresent } from 'framer-motion'
import { FaCode, FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiMoon, FiSun, FiZap, FiZapOff } from 'react-icons/fi'
import useMotionPreference, { setReducedMotion } from '../hooks/useMotionPreference'
import MenuPreview from './MenuPreview'
import './Navbar.css'

const links = [
  ['hero', 'Home'], ['about', 'About'], ['experience', 'Experience'],
  ['projects', 'Projects'], ['skills', 'Skills'], ['timeline', 'Timeline'], ['contact', 'Contact'],
]
const socials = [
  ['LinkedIn', 'https://linkedin.com/in/mayank-kumar-004b5b280', FaLinkedin],
  ['GitHub', 'https://github.com/Mayankkvv', FaGithub],
  ['Codolio', 'https://codolio.com/profile/Mayank231', FaCode],
]
const ease = [0.76, 0, 0.24, 1]
const slide = { duration: 1, ease }

function currentSection() {
  const sections = Array.from(document.querySelectorAll('main > section[id]'))
  const section = sections.filter(el => el.getBoundingClientRect().top <= innerHeight * 0.4).at(-1)
  return section?.id === 'skill-list' ? 'skills' : section?.id
}

function Menu({ close, reduced, active }) {
  const [selected, setSelected] = useState(null)
  const present = useIsPresent()
  const MotionIcon = reduced ? FiZapOff : FiZap
  return (
    <motion.div className="menu-panel" id="portfolio-menu" inert={!present}
      initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
      transition={reduced ? { duration: 0 } : slide} onClick={close}>
      <div className="menu-content" data-lenis-prevent="">
        <div className="menu-links">
          {links.map(([id, title]) => (
            <a key={id} href={'/#' + id} aria-label={title}
              aria-current={active === id ? 'location' : undefined}
              onMouseEnter={() => setSelected(id)} onMouseLeave={() => setSelected(null)}
              onFocus={() => setSelected(id)} onBlur={() => setSelected(null)}>
              <span className="menu-word" aria-hidden="true" data-muted={!!selected && selected !== id}>
                {Array.from(title, (letter, index) => (
                  <motion.span key={index}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1, transition: reduced ? {duration: 0} : { ...slide, delay: index * 0.02 } }}
                    exit={{ y: '100%', opacity: 0, transition: reduced ? {duration: 0} : {
                      duration: 0.7, ease, delay: (title.length - index) * 0.01,
                    } }}>
                    {letter}
                  </motion.span>
                ))}
              </span>
            </a>
          ))}
        </div>
        <div className="menu-previews" aria-hidden="true">
          <AnimatePresence>
            {selected && <motion.div className="menu-picture" key={selected}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.35 }}>
              <MenuPreview id={selected} />
            </motion.div>}
          </AnimatePresence>
        </div>
        <motion.button className="motion-setting" aria-pressed={reduced}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ delay: reduced || !present ? 0 : 0.5, duration: reduced ? 0 : 0.4 }}
          onClick={event => { event.stopPropagation(); setReducedMotion(!reduced) }}>
          <MotionIcon />{reduced ? 'Enable motion' : 'Reduce motion'}
        </motion.button>
      </div>
    </motion.div>
  )
}

function ThemeToggle({ reduced }) {
  const [light, setLight] = useState(() => {
    try { return localStorage.getItem('portfolio-theme') === 'light' } catch { return false }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = light ? 'light' : 'dark'
  }, [light])

  function toggle(event) {
    const theme = light ? 'dark' : 'light'
    const apply = () => {
      document.documentElement.dataset.theme = theme
      setLight(!light)
      try { localStorage.setItem('portfolio-theme', theme) } catch { /* Session only. */ }
    }
    if (reduced || !document.startViewTransition) return apply()
    const rect = event.currentTarget.getBoundingClientRect()
    const center = ' at ' + (rect.left + rect.width / 2) + 'px ' + (rect.top + rect.height / 2) + 'px'
    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate({
        clipPath: ['circle(0px' + center + ')', 'circle(150vmax' + center + ')'],
      }, { duration: 500, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' })
    }).catch(() => {})
  }
  return <button className="theme-switch" aria-label="Toggle theme" aria-pressed={light} onClick={toggle}>
    {light ? <FiSun /> : <FiMoon />}
  </button>
}

export default function Navbar({ loading }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(null)
  const toggle = useRef(null)
  const reduced = useMotionPreference()
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const escape = event => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current.focus()
      }
    }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [open])

  return (
    <motion.nav className="navbar" aria-label="Main" data-open={open}
      initial={{ y: -80 }} animate={{ y: loading ? -80 : 0 }}
      transition={{ duration: reduced ? 0 : 0.8 }}
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close()
      }}>
      <div className="navbar-inner">
        <a className="navbar-logo" href="/#hero" onClick={close}>Mayank Kumar</a>
        <ThemeToggle reduced={reduced} />
        {socials.map(([name, url, Icon]) => (
          <a className="navbar-social" key={name} href={url} aria-label={name} title={name}
            target="_blank" rel="noreferrer" onClick={close}>
            <Icon />{name === 'Codolio' && <span>Codolio</span>}
          </a>
        ))}
        <button ref={toggle} className="navbar-toggle" aria-expanded={open}
          aria-controls={open ? "portfolio-menu" : undefined} aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => { if (!open) setActive(currentSection()); setOpen(!open) }}>
          <span className="toggle-label" aria-hidden="true"><span>Menu</span><span>Close</span></span>
          <span className="burger" aria-hidden="true" />
        </button>
      </div>
      <motion.div className="menu-shade" aria-hidden="true" data-lenis-prevent="" initial={false}
        animate={{ height: open ? '100dvh' : 0 }}
        transition={reduced ? { duration: 0 } : slide} onClick={close} />
      <AnimatePresence mode="wait">
        {open && <Menu close={close} active={active} reduced={reduced} />}
      </AnimatePresence>
    </motion.nav>
  )
}
