import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useStill } from '../lib/motionSetting'

// Pulls its child a few pixels toward a mouse pointer.
export default function Magnetic({ children, strength = 0.25 }) {
  const reduced = useStill()
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 })

  const move = (event) => {
    if (reduced || event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - box.left - box.width / 2) * strength)
    y.set((event.clientY - box.top - box.height / 2) * strength)
  }
  const leave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.span className="magnetic" style={{ x, y }} onPointerMove={move} onPointerLeave={leave} whileTap={{ scale: 0.96 }}>
      {children}
    </motion.span>
  )
}
