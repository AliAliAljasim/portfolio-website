import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useMatch, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { personalInfo } from './data/portfolioData'
import { chapters } from './data/chapters'
import ParticleScene from './scene/ParticleScene'
import Dock from './components/Dock'
import MotionPrompt from './components/MotionPrompt'
import ProjectPanel from './components/ProjectPanel'
import Home from './views/Home'
import About from './views/About'
import Skills from './views/Skills'
import Projects from './views/Projects'
import Wip from './views/Wip'
import Contact from './views/Contact'

const VIEWS = [
  { id: 'home', name: 'Home', path: '/' },
  { id: 'about', name: 'About', path: '/about' },
  { id: 'projects', name: 'Projects', path: '/projects' },
  { id: 'skills', name: 'Skills', path: '/skills' },
  { id: 'wip', name: 'WIP', path: '/wip' },
  { id: 'contact', name: 'Contact', path: '/contact' }
]

// What the particles do on each screen. Projects take theirs from the selected project.
const STAGES = {
  home: { shape: 'name', side: 'center', colors: ['#f6f1ea', '#e0a458'], lift: 0.1 },
  about: { shape: 'layers', side: 'right', colors: ['#e0a458', '#f6f1ea'] },
  skills: { shape: 'dust', side: 'center', colors: ['#e0a458', '#a39c92'], alpha: 0.7 },
  wip: { shape: 'gear', side: 'right', colors: ['#f0c285', '#e0a458'] },
  contact: { shape: 'hello', side: 'center', colors: ['#f6f1ea', '#e0a458'], lift: 0.29, size: 0.55 }
}

const inFilter = (filter) => ({ project }) =>
  filter === 'all' || (filter === 'featured' ? project.featured : project.category === filter)

const wrap = (value, length) => (value + length) % length

export default function App() {
  const navigate = useNavigate()
  const location = useLocation()
  const match = useMatch('/projects/:id')
  const openId = chapters.find((chapter) => chapter.id === Number(match?.params.id))?.id
  const view = VIEWS.find((entry) => entry.path !== '/' && location.pathname.startsWith(entry.path))?.id ?? 'home'

  const [filter, setFilter] = useState(() => (openId && !chapters.find((c) => c.id === openId).project.featured ? 'all' : 'featured'))
  const [index, setIndex] = useState(() => Math.max(0, chapters.filter(inFilter(filter)).findIndex((c) => c.id === openId)))
  const [aboutTab, setAboutTab] = useState('me')
  const [bench, setBench] = useState(0)

  const list = chapters.filter(inFilter(filter))
  const chapter = list[Math.min(index, list.length - 1)]
  const step = useCallback((delta) => setIndex((i) => wrap(i + delta, list.length)), [list.length])
  const chooseFilter = (next) => {
    setFilter(next)
    setIndex(0)
  }

  const base =
    view === 'projects'
      ? { shape: chapter.shape, side: list.indexOf(chapter) % 2 ? 'right' : 'left', colors: chapter.colors, key: `project-${chapter.id}` }
      : { ...STAGES[view], key: view }
  const stage = { alpha: 1, lift: 0, size: 1, ...base }

  // Wheel and arrow keys move between screens, or between projects on the projects screen.
  const wheelLock = useRef(0)
  useEffect(() => {
    if (openId) return undefined
    const go = (delta) => {
      if (view === 'projects') return step(delta)
      const at = VIEWS.findIndex((entry) => entry.id === view)
      const to = VIEWS[at + delta]
      if (to) navigate(to.path)
    }
    const keys = (event) => {
      if (event.target.closest('input, textarea') || event.altKey || event.ctrlKey || event.metaKey) return
      if (event.key === 'ArrowRight') go(1)
      if (event.key === 'ArrowLeft') go(-1)
    }
    const wheel = (event) => {
      // Let a card that has more to show scroll itself first.
      const card = event.target.closest('.card, .strip ul, .tabs')
      if (card && (card.scrollHeight > card.clientHeight + 2 || card.scrollWidth > card.clientWidth + 2)) return
      if (Math.abs(event.deltaY) < 12 || event.timeStamp < wheelLock.current) return
      wheelLock.current = event.timeStamp + 800
      go(event.deltaY > 0 ? 1 : -1)
    }
    window.addEventListener('keydown', keys)
    window.addEventListener('wheel', wheel, { passive: true })
    return () => {
      window.removeEventListener('keydown', keys)
      window.removeEventListener('wheel', wheel)
    }
  }, [view, openId, step, navigate])

  const opened = location.key !== 'default'
  const close = useCallback(() => (opened ? navigate(-1) : navigate('/projects', { replace: true })), [opened, navigate])
  const next = useCallback(
    (to) => {
      setFilter('all')
      setIndex(chapters.findIndex((c) => c.id === to))
      navigate(`/projects/${to}`, { replace: true, state: location.state })
    },
    [navigate, location.state]
  )

  // Opening a project from the skills screen leaves that screen underneath.
  const under = useRef(view)
  if (!openId) under.current = view
  const shown = openId ? under.current : view

  const screens = {
    home: <Home />,
    about: <About tab={aboutTab} onTab={setAboutTab} />,
    skills: <Skills />,
    projects: <Projects list={list} index={list.indexOf(chapter)} filter={filter} onFilter={chooseFilter} onSelect={setIndex} onStep={step} />,
    wip: <Wip index={bench} onSelect={setBench} />,
    contact: <Contact />
  }

  return (
    <>
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <ParticleScene stage={stage} />
      <div className="app" {...(openId ? { inert: '' } : {})}>
        <header className="top">
          <Link to="/" className="logo serif">{personalInfo.name}</Link>
          <MotionPrompt />
        </header>
        <main>
          <AnimatePresence mode="wait">
            <motion.div key={shown} className="view" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.25 }}>
              {screens[shown]}
            </motion.div>
          </AnimatePresence>
        </main>
        <Dock views={VIEWS} current={shown} />
      </div>
      <AnimatePresence>
        {openId && <ProjectPanel key="panel" id={openId} onClose={close} onNext={next} />}
      </AnimatePresence>
    </>
  )
}
