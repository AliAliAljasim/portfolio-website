import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { personalInfo } from '../data/portfolioData'
import { EASE } from '../lib/motion'
import { useStill } from '../lib/motionSetting'
import Rise, { item } from '../components/Rise'
import Magnetic from '../components/Magnetic'

const BUILDS = ['desktop apps', 'mobile apps', 'AI agents', 'processors']

function Rotator() {
  const still = useStill()
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (still) return undefined
    const timer = setInterval(() => setIndex((i) => (i + 1) % BUILDS.length), 2000)
    return () => clearInterval(timer)
  }, [still])

  return (
    <p className="rotator serif">
      I build{' '}
      <span className="rotator-slot">
        <AnimatePresence mode="wait" initial={false}>
          <motion.em key={BUILDS[index]} initial={{ y: '100%', opacity: 0 }} animate={{ y: '0%', opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.3, ease: EASE }}>
            {BUILDS[index]}
          </motion.em>
        </AnimatePresence>
      </span>
    </p>
  )
}

export default function Home() {
  return (
    <div className="home">
      <h1 className="sr-name title">{personalInfo.name}</h1>
      <Rise className="home-copy" delay={0.8}>
        <motion.div variants={item}><Rotator /></motion.div>
        <motion.p variants={item} className="quiet">Computer engineering student and software engineer in Toronto.</motion.p>
        <motion.div variants={item} className="actions">
          <Magnetic><Link className="btn btn-solid" to="/projects">See my projects</Link></Magnetic>
          <Magnetic><Link className="btn" to="/contact">Say hello</Link></Magnetic>
        </motion.div>
      </Rise>
    </div>
  )
}
