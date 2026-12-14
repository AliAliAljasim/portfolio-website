import { motion, AnimatePresence } from 'framer-motion'
import { worksInProgress } from '../data/portfolioData'
import Title from '../components/Title'
import Rise, { item } from '../components/Rise'

function Dial({ value, size }) {
  return (
    <span className="dial" style={{ width: size, height: size }}>
      <svg viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="19" />
        {value > 0 && <motion.circle className="dial-fill" cx="22" cy="22" r="19" initial={{ pathLength: 0 }} animate={{ pathLength: value / 100 }} transition={{ duration: 1.3, delay: 0.2 }} />}
      </svg>
      <span>{value}%</span>
    </span>
  )
}

export default function Wip({ index, onSelect }) {
  const project = worksInProgress[index]
  return (
    <Rise className="card card-left">
      <Title text="Works in progress" />
      <motion.ul variants={item} className="bench">
        {worksInProgress.map((entry, i) => (
          <li key={entry.id}>
            <button type="button" aria-pressed={i === index} onClick={() => onSelect(i)}>
              <Dial value={entry.progress} size={48} />
              <span>{entry.title}<small className="quiet">{entry.status}</small></span>
            </button>
          </li>
        ))}
      </motion.ul>
      <AnimatePresence mode="wait">
        <motion.div key={project.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.2 }}>
          <p>{project.description}</p>
          <ul className="tags">{project.technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul>
        </motion.div>
      </AnimatePresence>
    </Rise>
  )
}
