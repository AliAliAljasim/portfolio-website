export const personalInfo = {
  name: "Ali Ali Al-Jasim",
  title: "Computer Engineering Student & Software Engineer",
  subtitle: "Building AI-powered solutions and digital experiences",
  description: "Computer Engineering student at Toronto Metropolitan University with hands-on internship experience in AI development, frontend engineering, and systems engineering. Passionate about building impactful tools that solve real-world problems.",
  email: "ali.ali.aljasim2005@gmail.com",
  phone: "647-904-3505",
  location: "Toronto, Ontario",
  github: "https://github.com/AliAliAljasim",
  linkedin: "https://www.linkedin.com/in/ali-ali-al-jasim/"
}

export const skills = [
  {
    category: "Programming Languages",
    items: [
      { name: "Python", level: 95 },
      { name: "JavaScript", level: 90 },
      { name: "Java", level: 85 },
      { name: "Svelte", level: 90 },
      { name: "Dart", level: 90 },
      { name: "C / C++", level: 85 },
      { name: "MATLAB", level: 70 }
    ]
  },
  {
    category: "Frameworks & Tools",
    items: [
      { name: "Flutter", level: 85 },
      { name: "AWS", level: 75 },
      { name: "AutoCAD", level: 70 },
      { name: "Blender", level: 65 },
      { name: "MS Office", level: 92 },
      { name: "Google Suites", level: 92 }
    ]
  },
  {
    category: "Languages",
    items: [
      { name: "English", level: 100 },
      { name: "Arabic", level: 100 },
      { name: "French", level: 75 }
    ]
  }
]

export const projectCategories = [
  { id: 'featured',         name: 'Featured' },
  { id: 'web',              name: 'Web' },
  { id: 'desktop',          name: 'Desktop' },
  { id: 'mobile',           name: 'Mobile' },
  { id: 'systems-embedded', name: 'Systems & Embedded' },
  { id: 'all',              name: 'All Projects' },
]

export const projects = [
  {
    id: 1,
    title: "AI-Powered Study App",
    description: "A fully functioning Flutter study app that optimises study routines, calculates grade averages, analyses marks, and provides AI-driven suggestions for more effective study sessions.",
    overview: [
      "A cross-platform mobile app built with Flutter that combines study scheduling, grade tracking, and AI-powered recommendations to help students study smarter. The app analyses your marks over time, calculates weighted grade averages, and uses an AI engine to surface personalised study strategies.",
      "Designed with a clean, intuitive UI, the app removes the friction from managing academic performance — replacing scattered notes and spreadsheets with a single tool that understands how you study and adapts to help you improve."
    ],
    features: [
      "Grade average calculator with weighted course inputs",
      "Study session scheduler and time tracker",
      "AI-generated study suggestions based on performance trends",
      "Mark analysis with subject-by-subject breakdown",
      "Cross-platform — runs on both iOS and Android via Flutter"
    ],
    highlights: [
      "Fully functioning cross-platform mobile app",
      "AI-driven personalisation tailored to each student's data",
      "Optimises study routines based on real academic performance"
    ],
    technologies: ["Flutter", "Dart"],
    github: "https://github.com/AliAliAljasim/studyapp",
    live: "#",
    featured: false,
    category: "mobile",
    date: "August 2025",
    image: null
  },
  {
    id: 2,
    title: "Global Climate Monitor",
    description: "A web application that transforms raw NOAA climate records into interactive visualisations — making long-term climate trends intuitive and impactful. Features global temperature anomaly charts spanning 80+ years, real-time CO₂, methane, and Arctic sea ice indicators, and historical data drawn from NASA and NOAA datasets.",
    overview: [
      "An interactive web application that turns decades of raw climate data into clear, compelling visualisations. Built on publicly available NASA GISS and NOAA datasets, it makes climate science accessible — not just to researchers, but to anyone who wants to understand how the planet is changing.",
      "The entire application runs client-side with no backend, processing and rendering data directly in the browser. Charts are interactive, responsive, and designed to tell a coherent story across multiple climate indicators simultaneously."
    ],
    features: [
      "Global temperature anomaly charts spanning 80+ years of NASA GISS data",
      "Real-time CO₂, methane, and Arctic sea ice extent indicators",
      "Historical data sourced directly from NASA and NOAA public datasets",
      "Fully responsive layout — works on desktop, tablet, and mobile",
      "Zero backend — all data processing done client-side in the browser"
    ],
    highlights: [
      "Deployed live on Vercel",
      "80+ years of climate data visualised interactively",
      "Data sourced from NASA GISS and NOAA — no third-party APIs"
    ],
    technologies: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/AliAliAljasim/global-climate-Monitor",
    live: "https://global-climate-monitor.vercel.app/",
    featured: true,
    category: "web",
    date: "March 2026",
    image: "/Global-Climate-Monitor.webp"
  },
  {
    id: 3,
    title: "Finance Calculator",
    description: "A Python-based calculator that handles basic arithmetic (BEDMAS) and advanced finance functions. Simplifies complex financial calculations, enhancing user efficiency by 40%.",
    overview: [
      "A Python command-line calculator designed for both everyday arithmetic and advanced financial use. Built to handle BEDMAS-correct calculations alongside finance-specific functions like compound interest, loan repayment schedules, and investment growth projections.",
      "The tool was built to eliminate the back-and-forth of manual financial calculations — combining a correct arithmetic engine with domain-specific finance functions in a single, fast CLI tool."
    ],
    features: [
      "Full BEDMAS (order of operations) arithmetic engine",
      "Compound interest calculator with configurable compounding periods",
      "Loan repayment schedule generator",
      "Investment growth projections over custom time horizons",
      "Clean, interactive command-line interface"
    ],
    highlights: [
      "Improved user calculation efficiency by 40%",
      "Handles complex multi-step financial expressions correctly",
      "Single-file Python tool — no dependencies, runs anywhere"
    ],
    technologies: ["Python"],
    github: "https://github.com/AliAliAljasim/Calculator",
    live: "#",
    featured: false,
    category: "web",
    date: "June 2024",
    image: null
  },
  {
    id: 4,
    title: "Global Temperature Analysis",
    description: "A C-based CSV analysis program that uses Gnuplot to visualize temperature patterns across regions over centuries, computing annual and centurial averages to study Global Warming trends.",
    overview: [
      "A data analysis tool written in C that parses large CSV datasets of historical temperature records and uses Gnuplot to render detailed visualisations. Built to study long-term warming trends across different geographic regions spanning multiple centuries.",
      "The program reads raw climate CSV files, computes annual and century-scale averages per region, and automatically generates comparative charts — giving a clear picture of how global temperatures have shifted over time."
    ],
    features: [
      "Custom CSV parser written from scratch in C",
      "Annual and centurial temperature average computation",
      "Multi-region comparative trend analysis",
      "Automated Gnuplot chart generation from processed data",
      "Handles large historical datasets spanning multiple centuries"
    ],
    highlights: [
      "Processes centuries of raw temperature records",
      "Generates publication-quality charts via Gnuplot",
      "Written entirely in C with no external parsing libraries"
    ],
    technologies: ["C", "Gnuplot"],
    github: "https://github.com/AliAliAljasim/globalTemperatureAnalysis",
    live: "#",
    featured: false,
    category: "systems-embedded",
    date: "October 2024",
    image: null
  },
  {
    id: 5,
    title: "32 Bit CPU - FPGA Board",
    description: "A 32-bit CPU design implemented on an FPGA board using VHDL, featuring a custom instruction set architecture, pipelining, and memory management to demonstrate fundamental computer architecture concepts.",
    overview: [
      "A fully functional 32-bit CPU designed from the ground up and synthesised onto an FPGA board using VHDL. The design features a custom instruction set architecture (ISA), a multi-stage pipeline, and a working memory management unit — demonstrating core principles of computer architecture at the hardware level.",
      "Every component — from the ALU and control unit to the pipeline registers and memory interface — was designed and verified in simulation before being deployed to real hardware. This project was a deep dive into digital design, timing constraints, and the gap between software abstractions and physical circuits."
    ],
    features: [
      "Custom 32-bit instruction set architecture (ISA) designed from scratch",
      "Multi-stage instruction pipeline for improved throughput",
      "Memory management unit with address decoding",
      "FPGA-synthesisable VHDL implementation",
      "Simulation-verified design with testbench coverage"
    ],
    highlights: [
      "Fully synthesised and deployed to real FPGA hardware",
      "Custom ISA designed from first principles",
      "Demonstrates pipeline, memory, and control logic at the gate level"
    ],
    technologies: ["VHDL"],
    github: "https://github.com/AliAliAljasim/cpu32",
    live: "#",
    featured: true,
    category: "systems-embedded",
    date: "March 2026",
    image: null
  },
  {
    id: 6,
    title: "Study Seas\u00a0- Gamified Study Companion",
    description: "A React Native mobile app that turns studying into a reward loop — earn fish eggs through focus sessions and daily logins, hatch them into collectible species, and build out your aquarium as you track tasks, grades, and calendar events.",
    overview: [
      "Study Seas is a full-stack mobile study companion built with React Native and Firebase, designed to make consistent studying feel rewarding. The app connects focus sessions, task management, and academic tracking to a fish-collection mechanic — complete a Pomodoro, earn an egg, hatch a species, and unlock new aquarium biomes as your collection grows.",
      "Every feature feeds into the same loop: the timer awards eggs, tasks are linked to sessions, grades and GPA are tracked over semesters, and the aquarium evolves alongside your study habits. The backend is fully real-time via Firestore, with streak tracking, session logging, and rarity-weighted hatching rolls all tied to a single authenticated user profile."
    ],
    features: [
      "Focus timer with Pomodoro, Flowtime, and 52/17 Rule study techniques",
      "Task manager with priority levels, subtasks, repeat intervals, and real-time Firestore sync",
      "Calendar with colour-coded event categories and upcoming event panel",
      "Grade tracker with weighted assignments, letter grades, and cumulative GPA trend chart",
      "Aquarium with 51 collectible fish species across 6 rarity tiers and 7 unlockable biomes",
      "Daily login egg bonus with Eastern Time midnight detection",
      "7 hand-crafted SVG biome backgrounds with particle effects and fluid animations",
      "Firebase Authentication with email/password and Google OAuth",
      "Light/dark/system theme support with persistent state",
      "First-time user tutorial overlay with step-based spotlight progression"
    ],
    highlights: [
      "Full gamification loop: study session → egg reward → rarity-weighted hatch → biome unlock",
      "51 unique fish sprites rendered as SVGs across Trash, Common, Uncommon, Rare, Epic, and Legendary tiers",
      "Real-time Firestore architecture with onSnapshot listeners for live cross-tab consistency"
    ],
    technologies: ["React Native", "Expo", "TypeScript", "Firebase", "Firestore", "React Native SVG"],
    github: "https://github.com/AliAliAljasim/study-seas-app",
    live: "#",
    featured: true,
    category: "mobile",
    date: "March 2026",
    image: "/StudySeas.webp",
    images: [
      "/StudySeas/IMG_2622.webp",
      "/StudySeas/IMG_2623.webp",
      "/StudySeas/IMG_2624.webp",
      "/StudySeas/IMG_2625.webp",
      "/StudySeas/IMG_2626.webp",
      "/StudySeas/IMG_2627.webp",
      "/StudySeas/IMG_2628.webp",
      "/StudySeas/IMG_2629.webp",
      "/StudySeas/IMG_2630.webp",
      "/StudySeas/IMG_2631.webp",
    ]
  },
  {
    id: 7,
    title: "Finance Tracker",
    description: "A university project: a personal finance web app for Canadians that reads bank and credit card statements, categorises the transactions, and tracks budgets and TFSA, FHSA and RRSP room, with all AI running locally.",
    overview: [
      "A university project built for Canadians who want to see where their money goes. You upload a bank or credit card statement, the app pulls out the transactions, sorts them into spending categories and lets you review them before anything is saved.",
      "All AI runs locally through Ollama, so no statement text or financial data leaves the machine. The backend is Python and Flask, with server-rendered pages in plain JavaScript and CSS and local JSON storage."
    ],
    features: [
      "Statement upload from PDF, JPG or PNG, with OCR for scans and masked account numbers",
      "Review screen to edit, recategorise or skip duplicates before saving",
      "Auto-categorisation from your own merchant rules, keyword rules, then a local LLM",
      "Monthly budgets with alerts at 80% and 100% of a limit",
      "Contribution room tracking for TFSA, FHSA, RRSP and other registered accounts",
      "AI assistant that answers questions about your own data"
    ],
    highlights: [
      "Private by design: AI runs locally with Ollama",
      "Checks that statement balances add up after parsing",
      "Built around Canadian registered accounts"
    ],
    technologies: ["Python", "Flask", "JavaScript", "CSS", "Ollama"],
    github: "https://github.com/AliAliAljasim/tide-finance-tracker",
    live: "#",
    featured: true,
    category: "web",
    date: "November 2026",
    image: null,
    video: null // demo video: put the file in public/ and set e.g. "/finance-demo.mp4"
  },
  {
    id: 8,
    title: "Rook",
    description: "A note-taking assistant for an Obsidian vault: chat with your notes, see how they link on a 2D or 3D map, and let it write only inside the vault.",
    overview: [
      "Rook is a Windows desktop app that runs the Claude Code CLI in WSL against an Obsidian vault. It can read, search and write notes from a chat, and its edits can be undone."
    ],
    features: [
      "Chat with your notes, with undo for edits",
      "Note viewer and link map with several 2D and 3D views",
      "Web clipping and quick capture",
      "Voice dictation with whisper.cpp",
      "Scheduled notes and updates from GitHub releases"
    ],
    technologies: ["Electron", "JavaScript", "Claude Code", "whisper.cpp"],
    github: "https://github.com/AliAliAljasim/Rook",
    live: "#",
    featured: true,
    category: "desktop",
    date: "December 2026",
    image: "/rook/1.webp",
    images: ["/rook/1.webp", "/rook/2.webp", "/rook/3.webp", "/rook/4.webp"]
  },
  {
    id: 9,
    title: "Wren",
    description: "A personal assistant for the day that brings together calendar, mail, school, money, memory and voice, with a companion phone app.",
    overview: [
      "Wren is a Windows desktop app with a TypeScript server inside it, plus an Expo phone app that talks to it over the local network. It connects to Google Calendar, Gmail and, read-only, to bank data through Plaid."
    ],
    features: [
      "Daily brief from your calendar, mail and tasks",
      "Grades and study planning",
      "Budgets and subscription tracking",
      "Voice conversation",
      "Companion phone app"
    ],
    technologies: ["Electron", "TypeScript", "Express", "Expo", "Claude"],
    live: "#",
    featured: true,
    category: "desktop",
    date: "December 2026",
    image: "/wren/1.webp",
    images: ["/wren/1.webp", "/wren/2.webp", "/wren/3.webp", "/wren/4.webp"]
  },
  {
    id: 10,
    title: "Canary",
    description: "A desktop music player for your YouTube Music library, with a turntable view, a mini player and no server or tracking.",
    overview: [
      "Canary signs in to Google from your own computer and plays your playlists and liked music. There is no Canary server, account or analytics."
    ],
    features: [
      "Your playlists and liked music",
      "Turntable now-playing view",
      "Mini player",
      "Search and add to playlists"
    ],
    technologies: ["Electron", "JavaScript", "YouTube Data API"],
    github: "https://github.com/AliAliAljasim/Canary",
    live: "#",
    featured: true,
    category: "desktop",
    date: "November 2026",
    image: "/canary/1.webp",
    images: ["/canary/1.webp", "/canary/2.webp", "/canary/3.webp"]
  },
  {
    id: 11,
    title: "Starling",
    description: "An AI-supported video editor with a built-in option for Manim animations.",
    overview: [
      "Starling is a desktop video editor with AI support. Claude does the edit, then I review it, add notes and export. It also has a built-in animations option powered by Manim."
    ],
    features: [
      "AI-supported video editing",
      "Built-in animations option with Manim",
      "Automated transcription",
      "Review and notes on each version"
    ],
    technologies: ["Python", "ffmpeg", "faster-whisper", "Manim", "Flask", "Electron"],
    live: "#",
    featured: true,
    category: "desktop",
    date: "December 2026",
    image: null
  },
]

export const experience = [
  {
    company: "Feranse AI Agents",
    position: "Software Engineer Intern",
    duration: "April 2025 – Present",
    location: "Montreal, Quebec",
    description: "Developing AI-powered agent tools to automate complex, repetitive tasks.",
    achievements: [
      "Automated repetitive enterprise workflows saving ~10–15 hours of manual work per week by developing AI-powered autonomous agents designed to solve operational tasks",
      "Improved AI agent execution speed by ~30% by building optimised Python-based interfaces and agent interaction pipelines",
      "Increased AI response accuracy by ~90% through advanced prompt engineering strategies for autonomous agent workflows"
    ]
  },
  {
    company: "AGF AI",
    position: "Frontend Software Engineer Intern",
    duration: "July 2024 – April 2025",
    location: "Longueuil, Quebec",
    description: "Developed an AI-powered tool for engineering industries with ChatGPT-level functionality.",
    achievements: [
      "Developed frontend architecture for an AI-powered engineering assistant platform supporting 800+ engineering users by building interactive components using Svelte and HTML, integrating Python backend APIs",
      "Improved application responsiveness by ~35% by reducing component render cycles and implementing lazy loading for large UI modules.",
      "Accelerated AI feature integration speed by ~40% by collaborating with backend engineers to deploy and connect machine learning models into the application"
    ]
  },
  {
    company: "AGF Groupe",
    position: "System Engineering Intern",
    duration: "April 2024 – August 2024",
    location: "Markham, Ontario",
    description: "Conducted technical repairs and maintenance on industrial equipment, large-scale servers, and corporate software systems.",
    achievements: [
      "Improved reliability of enterprise server and industrial equipment infrastructure across 10+ internal systems by diagnosing and resolving hardware and software failures using Oracle systems, proxy networks, and enterprise development tools",
      "Increased infrastructure scalability and deployment efficiency by ~30% by assisting in the migration of 20+ enterprise server workloads to AWS cloud environments",
      "Reduced system downtime incidents by ~25% by collaborating with cross-functional engineering teams to troubleshoot and resolve complex infrastructure and networking issues"
    ]
  }
]

export const worksInProgress = [

  {
    id: 3,
    title: "AliOS",
    description: "A 32-bit x86 operating system written in C and NASM, with UEFI boot, an NVMe driver, its own filesystem, preemptive scheduling, fork/exec, copy-on-write memory and a shell. The OS is complete; testing and hardware fine-tuning are next.",
    technologies: ["C", "NASM"],
    progress: 90,
    github: "#",
    status : "Hardware Testing",
  },
  {
    id: 7,
    title: "Smart LED Firmware",
    description: "Embedded firmware for a smart LED controller, supporting programmable lighting patterns, brightness control, and wireless configuration via a microcontroller.",
    technologies: ["C", "C++", "Arduino"],
    progress: 0,
    github: "#",
    status: "To Be Started",
  },
  {
    id: 5,
    title: "Physics Simulation Engine",
    description: "A personal hobby project to create a physics simulation engine in C++ that models real-world physics phenomena, such as gravity, collisions, and fluid dynamics, for educational and entertainment purposes.",
    technologies: ["C++"],
    progress: 0,
    github: "#",
    status : "To Be Started",
  },
  {
    id: 6,
    title: "Ali's Programming Language",
    description: "Already working on designing an OS, why not make a language to go with it. This is a project to create my own Programming language, and create 3 games with it.",
    technologies: ["C", "Assembly"],
    progress: 0,
    github: "#",
    status : "To Be Started",
  }
]

export const education = [
  {
    degree: "Bachelor's in Computer Engineering",
    school: "Toronto Metropolitan University",
    year: "September 2023 – April 2027",
    description: "GPA: 3.10 | Dean's List | Expected Graduation: April 2027\nRelated Coursework: Digital Systems, Electronic Networks, Software Systems, Computer Programming Fundamentals, Microprocessors, Database Systems"
  }
]
