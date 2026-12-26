import useMotionPreference from '../hooks/useMotionPreference'
import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import {
  SiReact, SiNodedotjs, SiVite, SiTailwindcss, SiCodemirror, SiExpress,
  SiMongodb, SiMongoose, SiJsonwebtokens, SiJest, SiVercel, SiRender,
  SiRedis, SiSocketdotio, SiCplusplus, SiCmake, SiPython, SiFastapi,
  SiMeta, SiPytorch, SiDocker, SiScikitlearn, SiPandas, SiNumpy,
} from 'react-icons/si'
import { FiActivity, FiCpu, FiCode, FiGitBranch, FiGrid, FiKey, FiLayers, FiLock, FiServer, FiShare2, FiSliders } from 'react-icons/fi'

const icons = {
  React: SiReact, 'Node.js': SiNodedotjs, Vite: SiVite, 'Tailwind CSS': SiTailwindcss,
  CodeMirror: SiCodemirror, Express: SiExpress, MongoDB: SiMongodb, 'MongoDB Atlas': SiMongodb,
  Mongoose: SiMongoose, JWT: SiJsonwebtokens, Jest: SiJest, Vercel: SiVercel, Render: SiRender,
  Redis: SiRedis, 'Socket.IO': SiSocketdotio, 'C++17': SiCplusplus, CMake: SiCmake,
  Python: SiPython, FastAPI: SiFastapi, 'LLaMA 3': SiMeta, PyTorch: SiPytorch,
  Docker: SiDocker, 'Scikit-Learn': SiScikitlearn, Pandas: SiPandas, NumPy: SiNumpy,
  'WebSocket (ws)': FiShare2, 'Custom CRDT': FiGitBranch, bcrypt: FiLock, OAuth2: FiKey,
  'React Flow': FiShare2, Zustand: FiLayers, BullMQ: FiServer, Multithreading: FiCpu,
  XGBoost: FiGitBranch, SHAP: FiActivity, Optuna: FiSliders, PCAP: FiGrid,
}
const frontend = new Set(['React', 'React Flow', 'Zustand', 'CodeMirror', 'Vite', 'Tailwind CSS'])
const tooling = new Set(['Jest', 'Supertest', 'Vercel', 'Render', 'Docker', 'CMake'])

function DockIcon({ name, pointer }) {
  const item = useRef(null)
  const Icon = icons[name] || FiCode
  const reduced = useMotionPreference()
  const size = useTransform(pointer, point => {
    const bounds = item.current?.getBoundingClientRect()
    if (!bounds || reduced || !point || point.y < bounds.top || point.y > bounds.bottom) return 1
    const distance = Math.abs(point.x - bounds.left - bounds.width / 2)
    return 1 + Math.max(0, 1 - distance / 150)
  })
  const scale = useSpring(size, { mass: 0.1, stiffness: 150, damping: 12 })
  const shift = useTransform(pointer, point => {
    const box = item.current?.getBoundingClientRect()
    if (!box || reduced || !point || point.y < box.top || point.y > box.bottom) return 0
    const dx = box.left + box.width / 2 - point.x
    return Math.sign(dx) * Math.min(Math.abs(dx) * 0.65, 38) * Math.max(0, 1 - Math.abs(dx) / 320)
  })
  const x = useSpring(shift, { mass: 0.1, stiffness: 150, damping: 12 })
  return (
    <span className="dock-slot" ref={item} tabIndex={0} aria-label={name} role="img">
      <motion.span className="dock-icon" style={{ scale, x }}><Icon /></motion.span>
      <span className="dock-tooltip">{name}</span>
    </span>
  )
}

export default function TechnologyDock({ stack }) {
  const pointer = useMotionValue(null)
  const groups = {}
  for (const name of stack) {
    const group = frontend.has(name) ? 'Frontend' : tooling.has(name) ? 'Tools'
      : stack.includes('Express') ? 'Backend' : 'Technology'
    groups[group] ??= []
    groups[group].push(name)
  }
  return (
    <div className="preview-docks">
      {['Frontend', 'Backend', 'Technology', 'Tools'].map(group => groups[group] && (
        <div key={group}>
          <div className="dock-label">{group}</div>
          <div className="dock-row" onMouseMove={event => pointer.set({ x: event.clientX, y: event.clientY })} onMouseLeave={() => pointer.set(null)}>
            {groups[group].map(name => <DockIcon name={name} key={name} pointer={pointer} />)}
          </div>
        </div>
      ))}
    </div>
  )
}
