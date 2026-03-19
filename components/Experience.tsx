'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaBriefcase, FaCalendar, FaMapMarkerAlt } from 'react-icons/fa'

const Experience = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const experiences = [
    {
      company: 'IBM',
      role: 'Senior Software Developer',
      period: 'Aug 2025 – Present',
      location: 'Client: Nationwide Building Society (UK Banking)',
      achievements: [
        'Built high performance caching platform (Speed Layer) improving API response times by 60%',
        'Developed REST APIs using Spring Boot serving 10M+ daily requests',
        'Performed P90, P95, P99 latency performance analysis and optimization',
        'Implemented comprehensive Dynatrace monitoring dashboards for real-time system health tracking',
        'Managed P1/P2 production incidents with 99.9% SLA compliance',
        'Built distributed microservices using Kafka and MongoDB for event-driven architecture',
        'Deployed applications using OpenShift, Docker, and Jenkins CI/CD pipelines',
        'Led code reviews and mentored junior developers on best practices'
      ],
      technologies: ['Java', 'Spring Boot', 'Kafka', 'MongoDB', 'Docker', 'OpenShift', 'Dynatrace', 'REST APIs']
    },
    {
      company: 'Tata Consultancy Services (TCS)',
      role: 'Java Developer',
      period: 'Jan 2021 –  Aug 2025',
      location: 'Client: Tata Tele Services Limited',
      achievements: [
        'Delivered 40+ requirements across multiple modules in telecom domain',
        'Developed utilities reducing coding effort by 80% and improving team productivity',
        'Built enterprise web applications using Spring Web Flow and Spring MVC',
        'Worked extensively with Oracle databases for complex data operations',
        'Managed deployments across SIT and UAT environments ensuring zero downtime',
        'Used Git version control and followed Agile/Scrum methodology',
        'Collaborated with cross-functional teams for requirement analysis and implementation',
        'Received 8x On-the-Spot Performance Awards for exceptional delivery'
      ],
      technologies: ['Java', 'Spring', 'Oracle', 'Spring Web Flow', 'Git', 'Agile', 'Maven']
    }
  ]

  return (
    <section id="experience" className="section-padding bg-dark-900/50">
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
              Work <span className="gradient-text">Experience</span>
            </h2>
            <div className="section-title-underline mx-auto"></div>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              5+ years of professional experience building enterprise-grade applications
            </p>
          </div>

          {/* Experience List */}
          <div className="space-y-6">
            {experiences.map((exp, index) => {
              const expColors = [
                { accent: 'text-cyan-400', bg: 'bg-gradient-cyan', icon: 'text-cyan-400', glow: 'rgba(6, 182, 212, 0.1)' },
                { accent: 'text-purple-400', bg: 'bg-gradient-purple', icon: 'text-purple-400', glow: 'rgba(139, 92, 246, 0.1)' },
                { accent: 'text-pink-400', bg: 'bg-gradient-pink', icon: 'text-pink-400', glow: 'rgba(236, 72, 153, 0.1)' },
                { accent: 'text-orange-400', bg: 'bg-gradient-multi', icon: 'text-orange-400', glow: 'rgba(249, 115, 22, 0.1)' },
              ]
              const color = expColors[index % expColors.length]
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`${color.bg} p-6 card-hover rounded-lg border border-gray-700/50 hover:border-gray-600/80 transition-all duration-300`}
                  whileHover={{ boxShadow: `0 0 25px ${color.glow}` }}
                >
                  {/* Header Section */}
                  <div className="mb-5 pb-5 border-b border-gray-700/50">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <FaBriefcase size={16} className={color.icon} />
                          <span className={`text-xs font-bold uppercase tracking-widest ${color.accent}`}>
                            {exp.company}
                          </span>
                        </div>
                        <h3 className={`text-lg font-bold ${color.accent} mb-2`}>
                          {exp.role}
                        </h3>
                      </div>
                    </div>

                    {/* Meta Info */}
                    <div className="flex flex-wrap gap-3 text-xs text-gray-400">
                      <div className="flex items-center gap-1">
                        <FaCalendar size={12} className={color.icon} />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FaMapMarkerAlt size={12} className={color.icon} />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Achievements - Limited to top 4 */}
                  <div className="mb-5">
                    <h4 className={`text-xs font-semibold ${color.accent} mb-3 uppercase tracking-wide`}>Key Achievements</h4>
                    <ul className="space-y-1.5">
                      {exp.achievements.slice(0, 4).map((achievement, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-300 text-xs leading-relaxed">
                          <span className={`${color.accent} mt-1.5 flex-shrink-0 font-bold`}>•</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                {/* Technologies */}
                <div>
                  <h4 className={`text-xs font-semibold ${color.accent} mb-2.5 uppercase tracking-wide`}>Technologies</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className={`px-2 py-1 bg-gray-800/50 ${color.accent} rounded text-xs font-medium border border-gray-700/50 hover:border-current hover:bg-gray-700/50 transition-all`}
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
        </motion.div>
      </div>
    </section>
  )
}

export default Experience

// Made with Bob
