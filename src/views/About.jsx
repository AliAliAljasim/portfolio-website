import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { personalInfo, experience, education, projects } from '../data/portfolioData'
import Title from '../components/Title'
import Tabs from '../components/Tabs'
import Rise, { item } from '../components/Rise'

const withFigures = (text) =>
  text.split(/(~?\d+(?:[–-]\d+)?(?:%|\+)?(?: hours)?)/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))

const TABS = [
  { id: 'me', name: 'Me' },
  { id: 'experience', name: 'Experience' },
  { id: 'education', name: 'Education' }
]

function Jobs() {
  const [index, setIndex] = useState(0)
  const job = experience[index]
  return (
    <>
      <Tabs label="Companies" items={experience.map((entry, i) => ({ id: i, name: entry.company }))} value={index} onChange={setIndex} />
      <AnimatePresence mode="wait">
        <motion.div key={index} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }}>
          <h3 className="serif">{job.position}</h3>
          <p className="quiet">{job.duration}, {job.location}</p>
          <ul className="list">
            {job.achievements.map((line, i) => (
              <motion.li key={line} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.09 }}>{withFigures(line)}</motion.li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </>
  )
}

export default function About({ tab, onTab }) {
  const school = education[0]
  return (
    <Rise className="card card-left">
      <Title text="About me" />
      <motion.div variants={item}><Tabs label="About sections" items={TABS} value={tab} onChange={onTab} /></motion.div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.25 }}>
          {tab === 'me' && (
            <>
              <img className="photo" src="/Profile.jpg" alt={personalInfo.name} width="96" height="96" />
              <p className="lead">{personalInfo.description}</p>
              <dl className="stats">
                <div><dt>projects</dt><dd className="serif">{projects.length}</dd></div>
                <div><dt>internships</dt><dd className="serif">{experience.length}</dd></div>
                <div><dt>GPA, Dean’s List</dt><dd className="serif">3.10</dd></div>
              </dl>
            </>
          )}
          {tab === 'experience' && <Jobs />}
          {tab === 'education' && (
            <>
              <h3 className="serif">{school.school}</h3>
              <p>{school.degree}</p>
              <p className="quiet">{school.year}</p>
              <p className="quiet pre">{school.description}</p>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </Rise>
  )
}
