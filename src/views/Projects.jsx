import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { projectCategories } from '../data/portfolioData'
import Tabs from '../components/Tabs'
import Title from '../components/Title'
import Rise, { item } from '../components/Rise'

export default function Projects({ list, index, filter, onFilter, onSelect, onStep }) {
  const { id, line, project, portrait } = list[index]
  const start = useRef(null)
  const strip = useRef(null)

  // Keep the selected project visible in the strip.
  useEffect(() => {
    const row = strip.current
    const chosen = row.children[index]
    row.scrollTo({ left: chosen.offsetLeft - (row.clientWidth - chosen.offsetWidth) / 2, behavior: 'smooth' })
  }, [index, filter])
  const shots = portrait ? [project.images[2], project.images[6], project.images[0]] : project.image ? [project.image] : []

  return (
    <div
      className="projects"
      onPointerDown={(e) => { start.current = e.pointerType === 'mouse' ? null : e.clientX }}
      onPointerUp={(e) => {
        if (start.current !== null && Math.abs(e.clientX - start.current) > 60) onStep(e.clientX < start.current ? 1 : -1)
        start.current = null
      }}
    >
      <div className="filters">
        <Tabs label="Filter projects" items={projectCategories} value={filter} onChange={onFilter} />
      </div>

      <div className={`slot ${index % 2 ? 'slot-left' : 'slot-right'}`}>
        <AnimatePresence mode="wait">
          <motion.article key={id} className="card" initial={{ opacity: 0, x: index % 2 ? -60 : 60, rotate: index % 2 ? -2 : 2 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.35 }}>
            <Rise>
              <Title text={project.title.replace(/ /g, ' ')} />
              <motion.p variants={item} className="lead">{line}</motion.p>
              <motion.ul variants={item} className="tags">{project.technologies.map((tech) => <li key={tech}>{tech}</li>)}</motion.ul>
              <motion.div variants={item} className="actions">
                <Link className="btn btn-solid" to={`/projects/${id}`}>Open project</Link>
                {project.live !== '#' && <a className="btn" href={project.live} target="_blank" rel="noopener noreferrer">Live site</a>}
                {project.github && <a className="btn" href={project.github} target="_blank" rel="noopener noreferrer">Code</a>}
              </motion.div>
              {shots.length > 0 && (
                <motion.div variants={item}>
                  <Link to={`/projects/${id}`} className={portrait ? 'preview preview-phones' : 'preview'} aria-label={`Open ${project.title}`}>
                    {shots.map((src) => <img key={src} src={src} alt="" />)}
                  </Link>
                </motion.div>
              )}
            </Rise>
          </motion.article>
        </AnimatePresence>
      </div>

      <div className="strip">
        <button type="button" className="arrow" onClick={() => onStep(-1)} aria-label="Previous project">‹</button>
        <ul ref={strip}>
          {list.map((entry, i) => (
            <li key={entry.id}>
              <button type="button" aria-current={i === index ? 'true' : undefined} onClick={() => onSelect(i)}>
                <span>{entry.project.title.split(/ | - /)[0]}</span>
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className="arrow" onClick={() => onStep(1)} aria-label="Next project">›</button>
      </div>
    </div>
  )
}
