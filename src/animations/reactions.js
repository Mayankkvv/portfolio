const icons = ['\u2764\ufe0f', '\u{1f602}', '\u{1f62e}', '\u{1f622}', '\u{1f621}', '\u{1f525}']
const colors = ['#ef4444', '#eab308', '#3b82f6', '#38bdf8', '#f97316', '#f59e0b']

function layer(host, name, x, y) {
  const el = document.createElement('div')
  el.className = name
  el.setAttribute('aria-hidden', 'true')
  el.style.left = x + 'px'
  el.style.top = y + 'px'
  host.append(el)
  return el
}

function burst(host, index, power, x, y) {
  const wave = layer(host, 'reaction-wave', x, y)
  wave.style.borderColor = colors[index]
  const radius = 100 + power * 280
  const animation = wave.animate([
    { transform: 'scale(0)', opacity: 1 },
    { transform: 'scale(' + radius / 10 + ')', opacity: 0 },
  ], { duration: 550, easing: 'ease-out' })
  animation.onfinish = () => wave.remove()

  for (let i = 0; i < 10 + power * 24; i++) {
    const icon = layer(host, 'reaction-icon', x, y)
    icon.textContent = icons[index]
    const angle = Math.random() * Math.PI * 2
    const distance = radius * (.35 + Math.random())
    const dx = Math.cos(angle) * distance
    const dy = Math.sin(angle) * distance - 60
    const flight = icon.animate(Array.from({ length: 21 }, (_, j) => {
      const t = j / 20
      const travel = t * (2 - t)
      return {
        translate: dx * travel + 'px ' + (dy * travel + 220 * t * t) + 'px',
        rotate: dx * t + 'deg',
        opacity: Math.min(1, 3 * (1 - t)),
      }
    }), 700 + Math.random() * 600)
    flight.onfinish = () => icon.remove()
  }
}

export function installReactions(media, signal) {
  let wheel, x, y, active, power, suppressUntil = 0
  function cancel() {
    wheel?.remove()
    wheel = null
  }
  function start(event) {
    if (event.button !== 2 || !media.matches || event.pointerType !== 'mouse' || event.shiftKey) return
    if (event.target.closest('a,button,input,textarea,select,[contenteditable],img,video,audio') || !window.getSelection()?.isCollapsed) return
    cancel()
    suppressUntil = performance.now() + 500
    active = -1
    x = event.clientX
    y = event.clientY
    wheel = layer(event.target.closest('dialog[open]') || document.body, 'reaction-wheel', x, y)
    icons.forEach((icon, index) => {
      const item = document.createElement('span')
      item.textContent = icon
      const angle = (index - 1) * Math.PI / 3
      item.style.translate = Math.cos(angle) * 85 + 'px ' + Math.sin(angle) * 85 + 'px'
      item.style.setProperty('--reaction', colors[index])
      wheel.append(item)
    })
  }
  function move(event) {
    if (!wheel) return
    const dx = event.clientX - x, dy = event.clientY - y
    const distance = Math.hypot(dx, dy)
    power = Math.min(1, Math.max(0, (distance - 20) / 480))
    const index = distance < 20 ? -1 : Math.floor((Math.atan2(dy, dx) / Math.PI * 3 + 7.5) % 6)
    if (active === index) return
    active = index
    Array.from(wheel.children).forEach((item, i) => item.classList.toggle('selected', i === index))
  }
  function finish(event) {
    if (!wheel || event.button !== 2) return
    move(event)
    if (active >= 0 && wheel.isConnected) burst(wheel.parentElement, active, power, event.clientX, event.clientY)
    suppressUntil = performance.now() + 150
    cancel()
  }
  window.addEventListener('pointerdown', start, { signal })
  window.addEventListener('pointermove', move, { signal })
  window.addEventListener('pointerup', finish, { signal })
  window.addEventListener('contextmenu', event => {
    if (!event.shiftKey && (wheel || performance.now() < suppressUntil)) event.preventDefault()
  }, { signal })
  window.addEventListener('keydown', event => { if (event.key === 'Escape') cancel() }, { signal })
  window.addEventListener('blur', cancel, { signal })
  window.addEventListener('pointercancel', cancel, { signal })
  signal.addEventListener('abort', cancel)
}
