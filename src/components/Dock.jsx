import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Dock({ views, current }) {
  return (
    <motion.nav className="dock" aria-label="Main" initial={{ y: 90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6, type: 'spring', stiffness: 140, damping: 16 }}>
      {views.map((view) => (
        <Link key={view.id} to={view.path} aria-current={current === view.id ? 'page' : undefined}>
          {current === view.id && <motion.span layoutId="dock-pill" className="pill" transition={{ type: 'spring', stiffness: 380, damping: 28 }} />}
          <span>{view.name}</span>
        </Link>
      ))}
    </motion.nav>
  )
}
