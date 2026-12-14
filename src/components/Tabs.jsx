import { useId } from 'react'
import { motion } from 'framer-motion'

export default function Tabs({ label, items, value, onChange }) {
  const id = useId()
  return (
    <div className="tabs" role="group" aria-label={label}>
      {items.map((entry) => (
        <button key={entry.id} type="button" aria-pressed={value === entry.id} onClick={() => onChange(entry.id)}>
          {value === entry.id && <motion.span layoutId={id} className="pill" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
          <span>{entry.name}</span>
        </button>
      ))}
    </div>
  )
}
