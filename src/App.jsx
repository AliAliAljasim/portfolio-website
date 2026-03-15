import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import WorkInProgress from './components/WorkInProgress'
import Contact from './components/Contact'
import ProjectDetail from './pages/ProjectDetail'

function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <WorkInProgress />
            <Contact />
          </main>
        } />
        <Route path="/projects/:id" element={<ProjectDetail />} />
      </Routes>
    </div>
  )
}

export default App