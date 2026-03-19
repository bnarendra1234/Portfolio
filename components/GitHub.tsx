'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaGithub, FaStar, FaCodeBranch } from 'react-icons/fa'

const GitHub = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="github" className="section-padding bg-dark-950">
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
              GitHub <span className="gradient-text">Activity</span>
            </h2>
            <div className="section-title-underline mx-auto"></div>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Open source contributions and personal projects
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* GitHub Stats */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="card-clean p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <FaGithub className="text-3xl text-primary-400" />
                <div>
                  <h3 className="text-lg font-bold text-white">GitHub Profile</h3>
                  <a
                    href="https://github.com/narendrabareddy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-400 hover:text-primary-300 transition-colors text-sm"
                  >
                    @narendrabareddy
                  </a>
                </div>
              </div>

              <div className="space-y-3">
                <motion.div 
                  whileHover={{ y: -2 }}
                  className="flex items-center justify-between p-3 bg-dark-900/50 rounded-lg border border-gray-800/50"
                >
                  <div className="flex items-center gap-2">
                    <FaCodeBranch className="text-primary-400 text-lg" />
                    <span className="text-gray-300 text-sm">Repositories</span>
                  </div>
                  <span className="text-xl font-bold text-primary-400">15+</span>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -2 }}
                  className="flex items-center justify-between p-3 bg-dark-900/50 rounded-lg border border-gray-800/50"
                >
                  <div className="flex items-center gap-2">
                    <FaStar className="text-primary-400 text-lg" />
                    <span className="text-gray-300 text-sm">Total Stars</span>
                  </div>
                  <span className="text-xl font-bold text-primary-400">50+</span>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -2 }}
                  className="flex items-center justify-between p-3 bg-dark-900/50 rounded-lg border border-gray-800/50"
                >
                  <div className="flex items-center gap-2">
                    <FaGithub className="text-primary-400 text-lg" />
                    <span className="text-gray-300 text-sm">Contributions</span>
                  </div>
                  <span className="text-xl font-bold text-primary-400">500+</span>
                </motion.div>
              </div>

              <motion.a
                href="https://github.com/narendrabareddy"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ opacity: 0.9 }}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors text-sm"
              >
                <FaGithub size={16} />
                View Profile
              </motion.a>
            </motion.div>

            {/* Contribution Graph Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="card-clean p-6"
            >
              <h3 className="text-lg font-bold text-white mb-6">Contribution Activity</h3>
              
              {/* GitHub Contribution Graph */}
              <div className="aspect-video bg-dark-900/50 rounded-lg flex items-center justify-center mb-6 border border-gray-800/50">
                <div className="text-center">
                  <FaGithub className="text-5xl text-primary-400 mx-auto mb-3" />
                  <p className="text-gray-400 text-sm">
                    Visit GitHub profile to see<br />contribution activity
                  </p>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="space-y-3">
                <h4 className="font-semibold text-white mb-3">Recent Activity</h4>
                <div className="space-y-2">
                  <motion.div 
                    whileHover={{ x: 4 }}
                    className="flex items-start gap-2.5 p-3 bg-dark-900/50 rounded border border-gray-800/50"
                  >
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5 flex-shrink-0"></div>
                    <div min-w-0>
                      <p className="text-gray-300 text-xs font-medium">Pushed to main branch</p>
                      <p className="text-gray-500 text-xs">Portfolio project updates</p>
                    </div>
                  </motion.div>
                  <motion.div 
                    whileHover={{ x: 4 }}
                    className="flex items-start gap-2.5 p-3 bg-dark-900/50 rounded border border-gray-800/50"
                  >
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></div>
                    <div min-w-0>
                      <p className="text-gray-300 text-xs font-medium">Created new repository</p>
                      <p className="text-gray-500 text-xs">Microservices demo project</p>
                    </div>
                  </motion.div>
                  <motion.div 
                    whileHover={{ x: 4 }}
                    className="flex items-start gap-2.5 p-3 bg-dark-900/50 rounded border border-gray-800/50"
                  >
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-1.5 flex-shrink-0"></div>
                    <div min-w-0>
                      <p className="text-gray-300 text-xs font-medium">Opened pull request</p>
                      <p className="text-gray-500 text-xs">Feature enhancement</p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default GitHub

// Made with Bob
