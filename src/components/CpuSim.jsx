import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { FaPause, FaPlay, FaStepForward, FaRedo } from 'react-icons/fa'
import { EASE } from '../lib/motion'
import { useStill } from '../lib/motionSetting'

// The branch-loop test program from the CPU32 README. It ends with x2 = 6.
const PROGRAM = [
  'addi x1, x0, 3',
  'addi x2, x0, 0',
  'add  x2, x2, x1',
  'addi x1, x1, -1',
  'bne  x1, x0, loop'
]

const INITIAL = { pc: 0, x1: 0, x2: 0, last: null, cycle: 0, done: false }

function step(state) {
  if (state.done) return INITIAL
  let { pc, x1, x2 } = state
  const last = pc
  let taken = false
  if (pc === 0) x1 = 3
  if (pc === 1) x2 = 0
  if (pc === 2) x2 = x2 + x1
  if (pc === 3) x1 = x1 - 1
  if (pc === 4 && x1 !== 0) taken = true
  pc = taken ? 2 : pc + 1
  return { pc, x1, x2, last, taken, cycle: state.cycle + 1, done: pc >= PROGRAM.length }
}

const BLOCKS = [
  { id: 'pc', x: 4, w: 46, label: 'PC' },
  { id: 'imem', x: 74, w: 74, label: 'Instr mem' },
  { id: 'regs', x: 172, w: 78, label: 'Registers' },
  { id: 'alu', x: 282, w: 50, label: 'ALU' }
]

const WIRES = {
  fetch: 'M50 62 H74 M148 62 H172 M250 62 H282',
  writeback: 'M307 82 V108 L295 120 H223 L211 108 V82',
  branch: 'M307 42 V22 L295 10 H39 L27 22 V42'
}

function Register({ name, value }) {
  return (
    <div className="register">
      <span>{name}</span>
      <span className="register-value">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.b
            key={value}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            {value}
          </motion.b>
        </AnimatePresence>
      </span>
    </div>
  )
}

export default function CpuSim() {
  const reduced = useStill()
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.3 })
  const [state, setState] = useState(INITIAL)
  const [playing, setPlaying] = useState(!reduced)
  useEffect(() => setPlaying(!reduced), [reduced])

  useEffect(() => {
    if (!playing || !inView) return undefined
    const timer = setTimeout(() => setState(step), state.done ? 2600 : 1100)
    return () => clearTimeout(timer)
  }, [playing, inView, state])

  const branch = state.last === 4 && state.taken
  const writeback = state.last !== null && state.last < 4
  const active = state.last === null ? [] : [WIRES.fetch, ...(writeback ? [WIRES.writeback] : []), ...(branch ? [WIRES.branch] : [])]

  return (
    <div className="cpu" ref={ref}>
      <div className="cpu-head">
        <strong>CPU32, running its loop test</strong>
        <div className="cpu-controls">
          <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause simulation' : 'Run simulation'}>
            {playing ? <FaPause /> : <FaPlay />}
          </button>
          <button type="button" onClick={() => { setPlaying(false); setState(step) }} aria-label="Step one cycle">
            <FaStepForward />
          </button>
          <button type="button" onClick={() => setState(INITIAL)} aria-label="Reset simulation">
            <FaRedo />
          </button>
        </div>
      </div>

      <svg viewBox="0 0 340 128" className="datapath" role="img" aria-label="Single-cycle datapath: program counter, instruction memory, registers and ALU">
        {Object.values(WIRES).map((d) => <path key={d} d={d} className="wire" />)}
        {active.map((d, i) => (
          <motion.path
            key={`${state.cycle}-${d}`}
            d={d}
            className="wire wire-live"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, delay: i * 0.25, ease: 'easeInOut' }}
          />
        ))}
        {BLOCKS.map((block) => (
          <g key={block.id}>
            <rect x={block.x} y="42" width={block.w} height="40" rx="6" className="block" />
            <text x={block.x + block.w / 2} y="66" textAnchor="middle">{block.label}</text>
          </g>
        ))}
      </svg>

      <ol className="program">
        {PROGRAM.map((line, i) => (
          <li key={line} className={state.last === i ? 'is-current' : ''}>
            {state.last === i && <motion.span layoutId="cursor" className="program-cursor" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
            <span className="program-label">{i === 2 ? 'loop:' : ''}</span>
            <code>{line}</code>
          </li>
        ))}
      </ol>

      <div className="registers">
        <Register name="x1" value={state.x1} />
        <Register name="x2" value={state.x2} />
        <Register name="cycle" value={state.cycle} />
      </div>
    </div>
  )
}
