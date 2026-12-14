import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { skills, projects } from '../data/portfolioData'
import { useStill } from '../lib/motionSetting'
import Title from '../components/Title'
import Rise, { item } from '../components/Rise'

const EXTRA = ['AI Development', 'Prompt Engineering', 'Frontend Development', 'Server Migration', 'AWS Infrastructure', 'Oracle Systems', 'Data Analysis', 'Cross-functional Teams', 'Gnuplot', 'HTML', 'Agile', 'Technical Maintenance', 'Proxy Networks', 'Mobile App Development']

const usedIn = (skill) => {
  const names = skill.split('/').map((name) => name.trim())
  return projects.filter((project) => project.technologies.some((tech) => names.includes(tech)))
}

const TOOLS = skills.filter((group) => group.category !== 'Languages').flatMap((group) => group.items.map((entry) => entry.name))
const SPOKEN = skills.find((group) => group.category === 'Languages').items.map((entry) => entry.name)

// Skill names spread evenly over a sphere that turns on its own and can be dragged.
function Orbit({ selected, onSelect }) {
  const root = useRef(null)
  const reduced = useStill()

  useEffect(() => {
    const host = root.current
    const tags = [...host.children]
    const spread = tags.map((_, i) => {
      const y = 1 - (2 * (i + 0.5)) / tags.length
      const r = Math.sqrt(1 - y * y)
      const a = i * 2.39996
      return [Math.cos(a) * r, y, Math.sin(a) * r]
    })
    let yaw = 0
    let pitch = -0.2
    let speed = reduced ? 0 : 0.0032
    let last = null
    let hovering = false
    let frame = 0

    const render = () => {
      const radius = Math.min(host.clientWidth, host.clientHeight) * 0.42
      tags.forEach((tag, i) => {
        const [x, y, z] = spread[i]
        const x1 = x * Math.cos(yaw) - z * Math.sin(yaw)
        const z1 = x * Math.sin(yaw) + z * Math.cos(yaw)
        const y1 = y * Math.cos(pitch) - z1 * Math.sin(pitch)
        const z2 = y * Math.sin(pitch) + z1 * Math.cos(pitch)
        const depth = (z2 + 1) / 2
        tag.style.transform = `translate(-50%, -50%) translate(${x1 * radius * 1.15}px, ${y1 * radius}px) scale(${0.62 + depth * 0.55})`
        tag.style.opacity = 0.28 + depth * 0.72
        tag.style.zIndex = Math.round(depth * 100)
      })
    }
    const loop = () => {
      if (last === null && !hovering) yaw += speed
      render()
      frame = requestAnimationFrame(loop)
    }
    const down = (event) => { last = [event.clientX, event.clientY] }
    const move = (event) => {
      if (!last) return
      yaw -= (event.clientX - last[0]) * 0.008
      pitch = Math.max(-1.1, Math.min(1.1, pitch + (event.clientY - last[1]) * 0.006))
      last = [event.clientX, event.clientY]
    }
    const up = () => { last = null }
    const enter = (event) => { hovering = event.target !== host }
    const out = () => { hovering = false }

    loop()
    host.addEventListener('pointerdown', down)
    host.addEventListener('pointerover', enter)
    host.addEventListener('pointerleave', out)
    host.addEventListener('focusin', enter)
    host.addEventListener('focusout', out)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    return () => {
      cancelAnimationFrame(frame)
      host.removeEventListener('pointerdown', down)
      host.removeEventListener('pointerover', enter)
      host.removeEventListener('pointerleave', out)
      host.removeEventListener('focusin', enter)
      host.removeEventListener('focusout', out)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
  }, [reduced])

  return (
    <div className="orbit" ref={root}>
      {TOOLS.map((name) => (
        <button key={name} type="button" aria-pressed={selected === name} onClick={() => onSelect(name)} onFocus={() => onSelect(name)}>
          {name}
        </button>
      ))}
    </div>
  )
}

export default function Skills() {
  const [selected, setSelected] = useState('Python')
  const matches = usedIn(selected)

  return (
    <div className="skills">
      <Rise className="card card-left">
        <Title text="Skills" />
        <motion.p variants={item} className="quiet">Drag the sphere. Pick a skill to see where I used it.</motion.p>
        <motion.div variants={item} className="picked" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div key={selected} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.2 }}>
              <h3 className="serif">{selected}</h3>
              {matches.length
                ? <ul>{matches.map((project) => <li key={project.id}><Link to={`/projects/${project.id}`}>{project.title}</Link></li>)}</ul>
                : <p className="quiet">Part of my toolkit.</p>}
            </motion.div>
          </AnimatePresence>
        </motion.div>
        <motion.p variants={item} className="quiet">I speak {SPOKEN.slice(0, -1).join(', ')} and {SPOKEN.at(-1)}.</motion.p>
      </Rise>
      <motion.div className="orbit-wrap" initial={{ opacity: 0, scale: 0.4, rotate: -40 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 80, damping: 14 }}>
        <Orbit selected={selected} onSelect={setSelected} />
      </motion.div>
      <div className="marquee">
        {[0, 1].map((copy) => <ul key={copy} aria-hidden={copy === 1}>{EXTRA.map((name) => <li key={name} className="serif">{name}</li>)}</ul>)}
      </div>
    </div>
  )
}
