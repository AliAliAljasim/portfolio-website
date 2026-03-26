import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaArrowLeft, FaCheckCircle, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { projects, projectCategories } from '../data/portfolioData'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay }
})

const Slideshow = ({ images, title }) => {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  const go = (delta) => {
    setDirection(delta)
    setCurrent(i => (i + delta + images.length) % images.length)
  }

  return (
    <div style={{ position: 'relative', borderRadius: '1rem', overflow: 'hidden', background: '#0f172a', height: '440px' }}>
      <AnimatePresence mode="wait" custom={direction}>
        <motion.img
          key={current}
          src={images[current]}
          alt={`${title} screenshot ${current + 1}`}
          custom={direction}
          initial={{ opacity: 0, x: direction * 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -60 }}
          transition={{ duration: 0.3 }}
          style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
        />
      </AnimatePresence>

      {/* Prev / Next */}
      {images.length > 1 && (
        <>
          <button
            onClick={() => go(-1)}
            style={{
              position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)',
              background: 'rgba(0,0,0,0.45)', border: 'none', borderRadius: '50%',
              width: '2.2rem', height: '2.2rem', display: 'flex', alignItems: 'center',
              justifyContent: 'center', cursor: 'pointer', color: 'white',
            }}
          >
            <FaChevronLeft size={13} />
          </button>
          <button
            onClick={() => go(1)}
            style={{
              position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)',
              background: 'rgba(0,0,0,0.45)', border: 'none', borderRadius: '50%',
              width: '2.2rem', height: '2.2rem', display: 'flex', alignItems: 'center',
              justifyContent: 'center', cursor: 'pointer', color: 'white',
            }}
          >
            <FaChevronRight size={13} />
          </button>
        </>
      )}

      {/* Dots */}
      <div style={{ position: 'absolute', bottom: '0.75rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '0.4rem' }}>
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
            style={{
              width: i === current ? '1.4rem' : '0.5rem',
              height: '0.5rem',
              borderRadius: '9999px',
              background: i === current ? '#6366f1' : 'rgba(255,255,255,0.45)',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.25s',
              padding: 0,
            }}
          />
        ))}
      </div>

      {/* Counter */}
      <div style={{
        position: 'absolute', top: '0.75rem', right: '0.75rem',
        background: 'rgba(0,0,0,0.45)', color: 'white', borderRadius: '9999px',
        padding: '0.2rem 0.65rem', fontSize: '0.78rem', fontWeight: 600,
      }}>
        {current + 1} / {images.length}
      </div>
    </div>
  )
}

const ProjectDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const project = projects.find(p => p.id === Number(id))

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h2 className="text-2xl font-bold text-gray-700">Project not found</h2>
        <button onClick={() => navigate('/#projects')} className="btn btn-primary">
          Back to Projects
        </button>
      </div>
    )
  }

  const categoryName = projectCategories.find(c => c.id === project.category)?.name

  return (
    <motion.div
      className="min-h-screen bg-secondary"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      <div className="container" style={{ paddingTop: '7rem', paddingBottom: '5rem', maxWidth: '900px' }}>

        {/* Back Button */}
        <motion.button
          onClick={() => navigate('/#projects')}
          className="flex items-center font-medium"
          style={{
            gap: '0.6rem',
            marginBottom: '2rem',
            color: '#64748b',
            background: 'white',
            border: '1px solid #e2e8f0',
            borderRadius: '2rem',
            cursor: 'pointer',
            padding: '0.5rem 1.1rem',
            fontSize: '0.9rem',
            boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
          }}
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          whileHover={{ x: -3, boxShadow: '0 3px 10px rgba(99,102,241,0.15)', borderColor: '#a5b4fc', color: '#6366f1' }}
          whileTap={{ scale: 0.97 }}
          onMouseEnter={e => { e.currentTarget.style.color = '#6366f1'; e.currentTarget.style.borderColor = '#a5b4fc' }}
          onMouseLeave={e => { e.currentTarget.style.color = '#64748b'; e.currentTarget.style.borderColor = '#e2e8f0' }}
        >
          <FaArrowLeft size={12} />
          Back to Projects
        </motion.button>

        {/* Hero Image / Slideshow */}
        <motion.div style={{ marginBottom: '2.5rem', position: 'relative' }} {...fadeUp(0.05)}>
          {project.images?.length > 0 ? (
            <Slideshow images={project.images} title={project.title} />
          ) : (
            <div className="relative overflow-hidden rounded-2xl">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full object-cover"
                  style={{ maxHeight: '440px' }}
                />
              ) : (
                <div
                  className="w-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20"
                  style={{ height: '280px' }}
                >
                  <span style={{ fontSize: '6rem', fontWeight: 800, color: 'rgba(99,102,241,0.2)' }}>
                    {project.title[0]}
                  </span>
                </div>
              )}
            </div>
          )}
          {project.featured && (
            <div className="absolute top-3 left-3 px-3 py-1 bg-accent text-white text-xs font-bold rounded-full flex items-center gap-1" style={{ zIndex: 10 }}>
              <FaStar size={10} /> Featured
            </div>
          )}
        </motion.div>

        {/* Title + Meta */}
        <motion.div className="mb-6" {...fadeUp(0.1)}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.75rem', lineHeight: 1.15 }}>
            {project.title}
          </h1>
          <div className="flex items-center flex-wrap" style={{ gap: '0.5rem' }}>
            {categoryName && (
              <span className="px-3 py-1 rounded-full text-sm font-medium" style={{ background: 'rgba(99,102,241,0.1)', color: '#6366f1' }}>
                {categoryName}
              </span>
            )}
            {categoryName && project.date && (
              <span style={{ color: '#cbd5e1' }}>·</span>
            )}
            {project.date && (
              <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>{project.date}</span>
            )}
          </div>
        </motion.div>

        {/* Overview */}
        {project.overview && (
          <motion.div className="mb-10" {...fadeUp(0.15)}>
            <h2 style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Overview
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              {project.overview.map((para, i) => (
                <p key={i} style={{ color: '#475569', fontSize: '1.05rem', lineHeight: 1.75 }}>
                  {para}
                </p>
              ))}
            </div>
          </motion.div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2.5rem' }}>
          {/* Features */}
          {project.features && (
            <motion.div
              style={{ background: 'white', borderRadius: '1rem', padding: '1.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.07)' }}
              {...fadeUp(0.2)}
            >
              <h2 style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', marginBottom: '1rem' }}>
                Key Features
              </h2>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', listStyle: 'none', padding: 0, margin: 0 }}>
                {project.features.map((feature, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', color: '#334155', fontSize: '0.95rem', lineHeight: 1.5 }}>
                    <FaCheckCircle size={14} style={{ color: '#6366f1', marginTop: '3px', flexShrink: 0 }} />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {/* Highlights */}
          {project.highlights && (
            <motion.div
              style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(245,158,11,0.08) 100%)', borderRadius: '1rem', padding: '1.75rem', border: '1px solid rgba(99,102,241,0.12)' }}
              {...fadeUp(0.25)}
            >
              <h2 style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', marginBottom: '1rem' }}>
                Highlights
              </h2>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', listStyle: 'none', padding: 0, margin: 0 }}>
                {project.highlights.map((point, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', color: '#334155', fontSize: '0.95rem', lineHeight: 1.5 }}>
                    <FaStar size={13} style={{ color: '#f59e0b', marginTop: '3px', flexShrink: 0 }} />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </div>

        {/* Technologies */}
        <motion.div className="mb-10" {...fadeUp(0.3)}>
          <h2 style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', marginBottom: '0.75rem' }}>
            Technologies
          </h2>
          <div className="tech-tags-container">
            {project.technologies.map((tech, i) => (
              <span key={i} className="tech-tag">{tech}</span>
            ))}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div className="flex gap-4 flex-wrap" style={{ marginTop: '1rem' }} {...fadeUp(0.35)}>
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <FaGithub size={16} />
            View Code
          </motion.a>
          {project.live && project.live !== '#' && (
            <motion.a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <FaExternalLinkAlt size={13} />
              Live Demo
            </motion.a>
          )}
        </motion.div>

      </div>
    </motion.div>
  )
}

export default ProjectDetail
