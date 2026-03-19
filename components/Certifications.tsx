'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaCertificate, FaTrophy, FaAward } from 'react-icons/fa'

const Certifications = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const certifications = [
    {
      title: 'Professional Scrum Master – 1',
      issuer: 'Scrum.org',
      icon: FaCertificate,
      color: 'from-blue-500 to-blue-700'
    }
  ]

  const achievements = [
    {
      title: '10x On-the-Spot Performance Awards',
      description: 'Recognized for exceptional performance and timely delivery of critical features',
      icon: FaTrophy,
      color: 'from-yellow-500 to-yellow-700'
    },
    {
      title: 'Team Award',
      description: 'Awarded for major project delivery and outstanding team collaboration',
      icon: FaAward,
      color: 'from-purple-500 to-purple-700'
    },
    {
      title: '40+ Requirements Delivered',
      description: 'Successfully delivered 40+ complex requirements across multiple modules',
      icon: FaAward,
      color: 'from-green-500 to-green-700'
    },
    {
      title: '80% Coding Efficiency Improvement',
      description: 'Developed utilities that reduced coding effort by 80% across the team',
      icon: FaTrophy,
      color: 'from-red-500 to-red-700'
    }
  ]

  return (
    <section id="certifications" className="section-padding bg-dark-900/50">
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
              Certifications & <span className="gradient-text">Achievements</span>
            </h2>
            <div className="section-title-underline mx-auto"></div>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Professional certifications and recognition for excellence
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <FaCertificate className="text-cyan-400" size={20} />
                <span className="gradient-text-vibrant">Certifications</span>
              </h3>
              <div className="space-y-3">
                {certifications.map((cert, index) => {
                  const Icon = cert.icon
                  const certColors = ['text-cyan-400', 'text-purple-400', 'text-pink-400', 'text-orange-400']
                  const accentColor = certColors[index % certColors.length]
                  return (
                    <motion.div
                      key={index}
                      whileHover={{ y: -2, scale: 1.02 }}
                      className={`bg-gradient-multi p-4 card-hover rounded-lg border border-gray-700/50 hover:border-gray-600/80 transition-all`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`p-2.5 rounded-lg bg-gradient-to-br ${cert.color} flex-shrink-0`}>
                          <Icon className="text-white text-lg" />
                        </div>
                        <div className="flex-1">
                          <h4 className={`font-bold ${accentColor} mb-1 text-sm`}>
                            {cert.title}
                          </h4>
                          <p className="text-gray-400 text-xs">
                            Issued by: <span className={`${accentColor} font-semibold`}>{cert.issuer}</span>
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <FaTrophy className="text-orange-400" size={20} />
                <span className="gradient-text-rainbow">Achievements</span>
              </h3>
              <div className="space-y-3">
                {achievements.map((achievement, index) => {
                  const Icon = achievement.icon
                  const achieveColors = ['text-cyan-400', 'text-purple-400', 'text-pink-400', 'text-orange-400']
                  const accentColor = achieveColors[index % achieveColors.length]
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                      whileHover={{ y: -2, scale: 1.02 }}
                      className={`bg-gradient-multi p-4 card-hover rounded-lg border border-gray-700/50 hover:border-gray-600/80 transition-all`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`p-2.5 rounded-lg bg-gradient-to-br ${achievement.color} flex-shrink-0`}>
                          <Icon className="text-white text-lg" />
                        </div>
                        <div className="flex-1">
                          <h4 className={`font-bold ${accentColor} mb-1 text-sm`}>
                            {achievement.title}
                          </h4>
                          <p className="text-gray-400 text-xs">
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Certifications

// Made with Bob
