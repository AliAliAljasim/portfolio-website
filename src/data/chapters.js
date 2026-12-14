import { projects } from './portfolioData'

// The accent and its neighbours from the Rook and Groove design system.
const AMBER = ['#e0a458', '#f6f1ea']
const GOLD = ['#f0c285', '#e0a458']
const CREAM = ['#f6f1ea', '#e0a458']

// Order on the projects screen, and each project's sculpture.
const LOOKS = [
  { id: 8, shape: 'book', colors: AMBER, line: 'Chat with your Obsidian notes and see how they link.' },
  { id: 9, shape: 'wren', colors: AMBER, line: 'Calendar, mail, school and money in one daily assistant.' },
  { id: 10, shape: 'vinyl', colors: CREAM, line: 'Your YouTube Music library on a turntable.' },
  { id: 11, shape: 'starling', colors: AMBER, line: 'An AI-supported video editor with built-in Manim animations.' },
  { id: 7, shape: 'donut', colors: GOLD, line: 'Reads bank statements and tracks budgets, with the AI running on your own machine.' },
  { id: 6, shape: 'fish', colors: AMBER, line: 'Study, earn a fish egg, grow an aquarium.', portrait: true },
  { id: 2, shape: 'globe', colors: CREAM, line: 'Decades of NASA and NOAA records, turned into interactive charts.' },
  { id: 5, shape: 'chip', colors: GOLD, line: 'A single-cycle RISC-V style processor written in Verilog.' },
  { id: 1, shape: 'network', colors: AMBER, line: 'Schedules, weighted grades and study suggestions in one app.' },
  { id: 4, shape: 'waves', colors: GOLD, line: 'Centuries of temperature records, parsed in C and plotted with Gnuplot.' },
  { id: 3, shape: 'bars', colors: CREAM, line: 'Everyday arithmetic and finance functions on the command line.' }
]

export const chapters = LOOKS.map((look) => ({ ...look, project: projects.find((project) => project.id === look.id) }))
