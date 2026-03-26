import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { FaGithub, FaExternalLinkAlt, FaEye, FaCode } from 'react-icons/fa'
import { projects, projectCategories } from '../data/portfolioData'

const Projects = () => {
  const [filter, setFilter] = useState('featured')
  const navigate = useNavigate()

  const filteredProjects = projects.filter(project => {
    if (filter === 'all') return true
    if (filter === 'featured') return project.featured
    return project.category === filter
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  }

  return (
    <section id="projects" className="section bg-secondary">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">My Projects</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto"
          style={{ marginBottom: "1.5rem" }}> 
            Here are some of my recent projects that showcase my skills and experience.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="filter-btns-container"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {projectCategories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`filter-btn${filter === category.id ? ' active' : ''}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className="group"
                onClick={() => navigate(`/projects/${project.id}`)}
                style={{ cursor: 'pointer' }}
              >
                <div className="card h-full flex flex-col overflow-hidden">
                  {/* Project Image */}
                  {project.image && (
                  <div className="relative overflow-hidden rounded-lg mb-4" style={{ height: project.images ? '280px' : '192px', background: project.images ? '#0f172a' : 'transparent' }}>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full transition-transform duration-300"
                      style={{
                        objectFit: project.images ? 'contain' : 'cover',
                        objectPosition: 'center',
                      }}
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors duration-300"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={e => e.stopPropagation()}
                      >
                        <FaGithub size={20} />
                      </motion.a>
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors duration-300"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={e => e.stopPropagation()}
                      >
                        <FaExternalLinkAlt size={20} />
                      </motion.a>
                    </div>
                    {project.featured && (
                      <div className="absolute top-4 left-4 px-3 py-1 bg-accent text-white text-xs font-bold rounded-full">
                        Featured
                      </div>
                    )}
                  </div>
                  )}

                  {/* Project Content */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-bold text-gray-900">
                        {project.title}
                      </h3>
                      {project.date && (
                        <span className="text-xs text-gray-400 ml-2 mt-1 flex-shrink-0">{project.date}</span>
                      )}
                    </div>
                    <p className="text-gray-600 mb-4 flex-1">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="tech-tags-container">
                      {project.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="tech-tag"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="project-actions">
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${project.live && project.live !== '#' ? 'flex-1' : 'w-full'} btn btn-outline text-center`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={e => e.stopPropagation()}
                      >
                        <FaCode className="inline mr-2" />
                        Code
                      </motion.a>
                      {project.live && project.live !== '#' && (
                        <motion.a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 btn btn-primary text-center"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={e => e.stopPropagation()}
                        >
                          <FaEye className="inline mr-2" />
                          Live Demo
                        </motion.a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-lg text-gray-600 mb-6" style={{ marginTop: "1.5rem", marginBottom: "0.5rem" }}>
            Interested in working together? Let's discuss your next project!
          </p>
          <motion.a
            href="#contact"
            className="btn btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get In Touch
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects