import { createContext, useContext, useLayoutEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'

// Follows the device's reduced-motion setting until the visitor picks otherwise.
const Setting = createContext({ still: false })

const read = () => {
  const asked = new URLSearchParams(window.location.search).get('motion')
  if (asked === 'on' || asked === 'off') {
    localStorage.setItem('motion', asked)
    return asked
  }
  return localStorage.getItem('motion')
}

export function MotionSetting({ children }) {
  const [choice, setChoice] = useState(read)
  const [system] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const still = choice ? choice === 'off' : system

  useLayoutEffect(() => {
    document.documentElement.dataset.motion = still ? 'off' : 'on'
  }, [still])

  const choose = (value) => {
    localStorage.setItem('motion', value)
    setChoice(value)
  }

  return (
    <Setting.Provider value={{ still, choose, undecided: system && !choice }}>
      <MotionConfig reducedMotion={still ? 'always' : 'never'}>{children}</MotionConfig>
    </Setting.Provider>
  )
}

export const useMotionSetting = () => useContext(Setting)
export const useStill = () => useContext(Setting).still
