import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

const PAD = 24 // extra room around the bar so particles can move outside it

// point on a capsule outline: u goes from 0 to 1, nx/ny point outwards
function capsulePoint(box, u) {
  const r = box.h / 2
  const straight = Math.max(0, box.w - box.h)
  const arc = Math.PI * r
  let s = u * (2 * straight + 2 * arc)

  if (s < straight) return { x: box.x + r + s, y: box.y, nx: 0, ny: -1 }
  s -= straight
  if (s < arc) {
    const a = -Math.PI / 2 + s / r
    return { x: box.x + r + straight + Math.cos(a) * r, y: box.y + r + Math.sin(a) * r, nx: Math.cos(a), ny: Math.sin(a) }
  }
  s -= arc
  if (s < straight) return { x: box.x + r + straight - s, y: box.y + box.h, nx: 0, ny: 1 }
  const a = Math.PI / 2 + (s - straight) / r
  return { x: box.x + r + Math.cos(a) * r, y: box.y + r + Math.sin(a) * r, nx: Math.cos(a), ny: Math.sin(a) }
}

function makeDots(count) {
  return Array.from({ length: count }, (_, i) => ({
    u: (i + Math.random()) / count,
    spread: (Math.random() - 0.5) * 3,
    size: 0.6 + Math.random() * 1.3,
    phase: Math.random() * Math.PI * 2,
    pull: 0.05 + Math.random() * 0.13, // different speeds make the trailing cloud
    color: Math.random(),
    x: 0,
    y: 0,
  }))
}

export default function ParticleCanvas() {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const bar = canvas.parentElement
    const ctx = canvas.getContext('2d')
    const css = getComputedStyle(document.documentElement)
    const colors = ['--accent', '--accent-2', '--text'].map((name) => css.getPropertyValue(name).trim())

    const outline = makeDots(520)
    const ring = makeDots(130)
    const swarm = makeDots(260)
    const mouse = { x: -999, y: -999 }
    let swarmAlpha = 0
    let swarmReady = false
    let frame

    function follow(event) {
      const box = canvas.getBoundingClientRect()
      mouse.x = event.clientX - box.left
      mouse.y = event.clientY - box.top
    }

    // position of an element measured inside the canvas
    function boxOf(element) {
      const base = canvas.getBoundingClientRect()
      const box = element.getBoundingClientRect()
      return { x: box.left - base.left, y: box.top - base.top, w: box.width, h: box.height }
    }

    function dot(x, y, d, alpha) {
      ctx.globalAlpha = alpha
      ctx.fillStyle = colors[d.color < 0.6 ? 0 : d.color < 0.9 ? 1 : 2]
      ctx.fillRect(x, y, d.size, d.size)
    }

    // particles resting on an outline, pushed outwards near the cursor
    function drawOutline(dots, box, time, strength) {
      for (const d of dots) {
        const p = capsulePoint(box, d.u)
        const near = Math.max(0, 1 - Math.hypot(mouse.x - p.x, mouse.y - p.y) / 70)
        const wobble = reduceMotion ? 0 : Math.sin(time / 500 + d.phase) * 1.1
        const push = d.spread + wobble + near * near * strength
        dot(p.x + p.nx * push, p.y + p.ny * push, d, 0.35 + near * 0.65)
      }
    }

    function draw(time) {
      const ratio = window.devicePixelRatio || 1
      const width = bar.offsetWidth + PAD * 2
      const height = bar.offsetHeight + PAD * 2
      if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
        canvas.width = Math.round(width * ratio)
        canvas.height = Math.round(height * ratio)
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      ctx.clearRect(0, 0, width, height)

      drawOutline(outline, { x: PAD, y: PAD, w: bar.offsetWidth, h: bar.offsetHeight }, time, 10)

      const button = bar.querySelector('[data-cta]')
      if (button?.offsetWidth) drawOutline(ring, boxOf(button), time, 6)

      // the swarm flies to whichever link is marked with data-swarm
      const target = bar.querySelector('[data-swarm]')
      const visible = target?.offsetWidth > 0
      swarmAlpha += ((visible ? 1 : 0) - swarmAlpha) * 0.08
      if (visible) {
        const box = boxOf(target)
        for (const d of swarm) {
          const p = capsulePoint(box, d.u)
          const wobble = reduceMotion ? 0 : Math.sin(time / 300 + d.phase) * 1.4
          const tx = p.x + p.nx * (d.spread + wobble)
          const ty = p.y + p.ny * (d.spread + wobble)
          const pull = reduceMotion || !swarmReady ? 1 : d.pull
          d.x += (tx - d.x) * pull
          d.y += (ty - d.y) * pull
        }
        swarmReady = true
      }
      if (swarmReady) for (const d of swarm) dot(d.x, d.y, d, swarmAlpha * 0.95)

      frame = requestAnimationFrame(draw)
    }

    window.addEventListener('pointermove', follow)
    frame = requestAnimationFrame(draw)
    return () => {
      window.removeEventListener('pointermove', follow)
      cancelAnimationFrame(frame)
    }
  }, [reduceMotion])

  return <canvas ref={ref} className="navbar-particles" aria-hidden="true" />
}