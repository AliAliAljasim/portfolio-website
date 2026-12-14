import { motion } from 'framer-motion'
import { EASE } from '../lib/motion'

const letter = {
  hidden: { opacity: 0, y: '0.7em', rotate: 12 },
  show: { opacity: 1, y: 0, rotate: 0, transition: { duration: 0.7, ease: EASE } }
}

export default function Title({ text, className = '' }) {
  return (
    <motion.h2
      className={`title serif ${className}`}
      aria-label={text}
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.028 } } }}
    >
      {text.split(' ').map((word, w) => (
        <span key={w} aria-hidden="true">
          {w > 0 && ' '}
          <span className="word">
            {[...word].map((char, c) => <motion.span key={c} variants={letter}>{char}</motion.span>)}
          </span>
        </span>
      ))}
    </motion.h2>
  )
}
