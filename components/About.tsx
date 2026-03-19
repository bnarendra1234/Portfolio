'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="section-padding bg-dark-900/50">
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
              About <span className="gradient-text-rainbow">Me</span>
            </h2>
            <div className="section-title-underline mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left side - Image/Visual */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 via-purple-500 to-pink-500 rounded-2xl transform rotate-6 z-0"></div>
                <div className="absolute inset-0 bg-dark-800 rounded-2xl overflow-hidden z-10 border-2 border-gray-700/50">
                  <Image
                    src="/profile.jpg"
                    alt="Narendra Bareddy"
                    fill
                    className="object-cover"
                    priority
                    onError={() => {
                      // Fallback to initials if image not found
                    }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Right side - Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-6"
            >
              <h3 className="text-3xl font-bold gradient-text-vibrant">
                Senior Software Engineer
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                Experienced Software Engineer with <span className="text-cyan-400 font-semibold">5+ years</span> of expertise in building scalable enterprise applications and distributed systems. Specialized in backend development with a strong focus on performance optimization and system design.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Currently working at <span className="text-purple-400 font-semibold">IBM</span> as a Senior Software Developer, delivering high-performance solutions for <span className="text-pink-400 font-semibold">Nationwide Building Society</span> (UK Banking sector). Expert in developing microservices architecture using Java, Spring Boot, and event-driven systems with Kafka.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Proven track record in building enterprise banking systems, implementing distributed caching platforms, and managing production incidents. Strong experience with cloud-native technologies including Docker, Kubernetes/OpenShift, and AWS.
              </p>

              {/* Key Highlights */}
              <div className="grid grid-cols-2 gap-4 pt-8">
                <motion.div 
                  whileHover={{ y: -4, scale: 1.05 }}
                  className="bg-gradient-cyan p-4 rounded-lg border border-gray-700/50 hover:border-cyan-500/50 transition-all"
                >
                  <div className="text-3xl font-bold text-cyan-400 mb-1">5+</div>
                  <div className="text-gray-300 text-sm font-medium">Years Experience</div>
                </motion.div>
                <motion.div 
                  whileHover={{ y: -4, scale: 1.05 }}
                  className="bg-gradient-purple p-4 rounded-lg border border-gray-700/50 hover:border-purple-500/50 transition-all"
                >
                  <div className="text-3xl font-bold text-purple-400 mb-1">40+</div>
                  <div className="text-gray-300 text-sm font-medium">Projects Delivered</div>
                </motion.div>
                <motion.div 
                  whileHover={{ y: -4, scale: 1.05 }}
                  className="bg-gradient-pink p-4 rounded-lg border border-gray-700/50 hover:border-pink-500/50 transition-all"
                >
                  <div className="text-3xl font-bold text-pink-400 mb-1">8x</div>
                  <div className="text-gray-300 text-sm font-medium">Performance Awards</div>
                </motion.div>
                <motion.div 
                  whileHover={{ y: -4, scale: 1.05 }}
                  className="bg-gradient-multi p-4 rounded-lg border border-gray-700/50 hover:border-orange-500/50 transition-all"
                >
                  <div className="text-3xl font-bold text-orange-400 mb-1">100%</div>
                  <div className="text-gray-300 text-sm font-medium">Client Satisfaction</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About

// Made with Bob
