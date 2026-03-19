'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const projects = [
    {
      title: 'Microservices Banking Platform',
      description: 'Distributed banking backend system with event-driven architecture. Built high-performance REST APIs serving millions of requests daily with sub-100ms latency. Implemented comprehensive monitoring and alerting using Dynatrace.',
      technologies: ['Java', 'Spring Boot', 'Kafka', 'MongoDB', 'Docker', 'OpenShift'],
      features: [
        'Event-driven microservices architecture',
        'Real-time data processing with Kafka',
        'High-performance caching layer',
        'Comprehensive monitoring and alerting',
        '99.9% uptime SLA'
      ],
      github: '#',
      demo: '#'
    },
    {
      title: 'High Performance Caching Layer',
      description: 'Designed and implemented a speed layer caching system that improved API response times by 60%. Utilized distributed caching strategies with Redis and implemented intelligent cache invalidation mechanisms.',
      technologies: ['Spring Boot', 'Redis', 'Kafka', 'MongoDB', 'Dynatrace'],
      features: [
        'Distributed caching with Redis',
        'Intelligent cache invalidation',
        'P90/P95/P99 latency optimization',
        'Real-time performance monitoring',
        'Auto-scaling capabilities'
      ],
      github: '#',
      demo: '#'
    },
    {
      title: 'Telecom Order Management System',
      description: 'Enterprise-grade order management system for telecom operations. Managed complex order workflows, customer provisioning, and service activation processes. Delivered 40+ features across multiple modules.',
      technologies: ['Java', 'Spring', 'Oracle', 'Spring Web Flow', 'Maven'],
      features: [
        'Complex workflow management',
        'Customer provisioning automation',
        'Service activation processes',
        'Integration with legacy systems',
        'Comprehensive reporting dashboard'
      ],
      github: '#',
      demo: '#'
    },
    {
      title: 'Enterprise Monitoring Dashboard',
      description: 'Built comprehensive monitoring and observability platform using Dynatrace. Implemented custom dashboards for real-time system health tracking, performance metrics, and incident management.',
      technologies: ['Dynatrace', 'Spring Boot', 'REST APIs', 'Kafka', 'MongoDB'],
      features: [
        'Real-time system health monitoring',
        'Custom performance dashboards',
        'Automated alerting system',
        'Incident management integration',
        'Historical data analysis'
      ],
      github: '#',
      demo: '#'
    }
  ]

  return (
    <section id="projects" className="section-padding bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <div className="section-title-underline mx-auto"></div>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Enterprise-level projects showcasing expertise in building scalable systems
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => {
              const projectColors = [
                { bg: 'bg-gradient-cyan', accent: 'text-cyan-400', glow: 'rgba(6, 182, 212, 0.2)' },
                { bg: 'bg-gradient-purple', accent: 'text-purple-400', glow: 'rgba(139, 92, 246, 0.2)' },
                { bg: 'bg-gradient-pink', accent: 'text-pink-400', glow: 'rgba(236, 72, 153, 0.2)' },
                { bg: 'bg-gradient-multi', accent: 'text-orange-400', glow: 'rgba(249, 115, 22, 0.2)' },
              ]
              const color = projectColors[index % projectColors.length]
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`${color.bg} rounded-lg overflow-hidden card-hover group flex flex-col border border-gray-700/50 hover:border-gray-600/80 transition-all duration-300`}
                  whileHover={{ boxShadow: `0 0 30px ${color.glow}` }}
                >
                  {/* Project Header */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className={`text-lg font-bold ${color.accent} group-hover:brightness-125 transition-all flex-1`}>
                        {project.title}
                      </h3>
                      <div className="flex gap-3 ml-3 flex-shrink-0">
                        <a
                          href={project.github}
                          className={`${color.accent} hover:scale-125 transition-transform`}
                          aria-label="GitHub"
                        >
                          <FaGithub size={18} />
                        </a>
                        <a
                          href={project.demo}
                          className={`${color.accent} hover:scale-125 transition-transform`}
                          aria-label="Live Demo"
                        >
                          <FaExternalLinkAlt size={16} />
                        </a>
                      </div>
                    </div>

                    <p className="text-gray-300 mb-5 leading-relaxed text-sm">
                      {project.description}
                    </p>

                    {/* Features */}
                    <div className="mb-5">
                      <h4 className={`text-xs font-semibold ${color.accent} mb-2 uppercase tracking-wide`}>Highlights</h4>
                      <ul className="space-y-1.5">
                        {project.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-1.5 text-gray-300 text-xs">
                            <span className={`${color.accent} mt-0.5 flex-shrink-0`}>•</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 bg-primary-500/10 text-primary-400 rounded text-xs border border-primary-500/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* View More Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <a
              href="https://github.com/narendrabareddy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 bg-transparent text-primary-400 rounded-lg font-medium border-2 border-primary-500 hover:bg-primary-500 hover:text-white transition-colors"
            >
              <FaGithub size={20} />
              View More on GitHub
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects

// Made with Bob
