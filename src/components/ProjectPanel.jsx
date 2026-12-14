import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useIsPresent } from 'framer-motion'
import { chapters } from '../data/chapters'
import CpuSim from './CpuSim'
import { EASE } from '../lib/motion'
import useMediaQuery from '../hooks/useMediaQuery'

function Slideshow({ images, title, portrait }) {
  const [[current, direction], setSlide] = useState([0, 1])
  const total = images.length
  const go = (delta) => setSlide(([index]) => [(index + delta + total) % total, delta])
  const keys = (event) => {
    if (event.key === 'ArrowLeft') go(-1)
    if (event.key === 'ArrowRight') go(1)
  }

  return (
    <div className={portrait ? 'slideshow' : 'slideshow wide'} role="group" aria-roledescription="carousel" aria-label={`${title} screenshots`} onKeyDown={keys}>
      <div className="slide-stage">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.img
            key={current}
            src={images[current]}
            alt={`${title} screenshot ${current + 1}`}
            custom={direction}
            variants={{
              enter: (d) => ({ x: d * 180, rotate: d * 8, scale: 0.85, opacity: 0 }),
              center: { x: 0, rotate: 0, scale: 1, opacity: 1 },
              exit: (d) => ({ x: d * -180, rotate: d * -8, scale: 0.85, opacity: 0 })
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 220, damping: 26 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1)
              if (info.offset.x > 60) go(-1)
            }}
          />
        </AnimatePresence>
      </div>
      <div className="slide-controls">
        <button type="button" className="btn" onClick={() => go(-1)}>Previous</button>
        <span aria-live="polite">{current + 1} of {total}</span>
        <button type="button" className="btn" onClick={() => go(1)}>Next</button>
      </div>
    </div>
  )
}

export default function ProjectPanel({ id, onClose, onNext }) {
  const index = chapters.findIndex((chapter) => chapter.id === id)
  const { project, line, portrait } = chapters[index]
  const next = chapters[(index + 1) % chapters.length]
  const narrow = useMediaQuery('(max-width: 700px)')
  const panel = useRef(null)
  const present = useIsPresent()
  // Read during render: the page behind turns inert, and drops focus, as soon as this commits.
  const [opener] = useState(() => document.activeElement)
  const hidden = narrow ? { y: '100%' } : { x: '100%' }

  useEffect(() => {
    panel.current.scrollTop = 0
    panel.current.focus({ preventScroll: true })
  }, [id])

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
      opener?.focus?.({ preventScroll: true })
    }
  }, [opener])

  useEffect(() => {
    if (!present) return undefined
    const keys = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab') return
      const items = panel.current.querySelectorAll('a[href], button')
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', keys)
    return () => window.removeEventListener('keydown', keys)
  }, [onClose, present])

  return (
    <div className="overlay">
      <motion.div className="backdrop" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
      <motion.div
        ref={panel}
        className="panel"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        tabIndex={-1}
        initial={hidden}
        animate={{ x: 0, y: 0 }}
        exit={hidden}
        transition={{ duration: 0.65, ease: EASE }}
      >
        <button type="button" className="btn close" onClick={onClose}>Close</button>
        <motion.div key={id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7, ease: EASE }}>
          <header className="panel-head">
            <h2 className="title serif">{project.title}</h2>
            <p className="lead">{line}</p>
            <p className="quiet">{project.date}</p>
            <div className="actions">
              {project.live !== '#' && <a className="btn btn-solid" href={project.live} target="_blank" rel="noopener noreferrer">Live site</a>}
              {project.github && <a className="btn" href={project.github} target="_blank" rel="noopener noreferrer">View code</a>}
            </div>
          </header>

          {project.video && <video className="shot" src={project.video} controls playsInline preload="metadata" aria-label={`${project.title} demo video`} />}
          {project.images && <Slideshow key={id} images={project.images} title={project.title} portrait={portrait} />}
          {!project.images && project.image && <img className="shot" src={project.image} alt={`${project.title} screenshot`} />}
          {project.id === 5 && <CpuSim />}

          {project.overview.map((paragraph) => <p key={paragraph} className="overview">{paragraph}</p>)}

          <h3 className="serif">What it does</h3>
          <ul className="list">{project.features.map((entry) => <li key={entry}>{entry}</li>)}</ul>
          {project.highlights && (
            <>
              <h3 className="serif">Highlights</h3>
              <ul className="list">{project.highlights.map((entry) => <li key={entry}>{entry}</li>)}</ul>
            </>
          )}
          <ul className="tags">{project.technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul>

          <button type="button" className="next" onClick={() => onNext(next.id)}>
            <span className="quiet">Next project</span>
            <strong className="serif">{next.project.title}</strong>
          </button>
        </motion.div>
      </motion.div>
    </div>
  )
}
