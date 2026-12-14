import { motion } from 'framer-motion'
import { EASE } from '../lib/motion'

// Children arrive one after another, coming into focus.
export const item = {
  hidden: { opacity: 0, y: 34, filter: 'blur(12px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE } }
}

export default function Rise({ children, className, delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: delay } } }}
    >
      {children}
    </motion.div>
  )
}
