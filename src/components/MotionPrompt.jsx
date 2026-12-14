import { motion, AnimatePresence } from 'framer-motion'
import { useMotionSetting } from '../lib/motionSetting'

export default function MotionPrompt() {
  const { choose, undecided } = useMotionSetting()

  return (
    <AnimatePresence>
      {undecided && (
        <motion.aside className="motion-prompt" aria-label="Animation setting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <p>Your device has animations turned off, so this page is holding still.</p>
          <button type="button" className="btn btn-solid" onClick={() => choose('on')}>Play animations</button>
          <button type="button" className="btn" onClick={() => choose('off')}>Keep still</button>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
