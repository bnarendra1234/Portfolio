'use client'

import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaDownload } from 'react-icons/fa'
import { TypeAnimation } from 'react-type-animation'

const Hero = () => {
  const handleDownloadResume = () => {
    // Create a link to download resume
    const link = document.createElement('a')
    link.href = '/resume.pdf'
    link.download = 'Narendra_Bareddy_Resume.pdf'
    link.click()
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center section-padding relative overflow-hidden">
      {/* Colorful background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl -top-40 -left-40"></div>
        <div className="absolute w-80 h-80 bg-purple-500/10 rounded-full blur-3xl -bottom-40 -right-40"></div>
        <div className="absolute w-60 h-60 bg-pink-500/5 rounded-full blur-3xl top-1/2 left-1/3"></div>
        <div className="absolute w-72 h-72 bg-blue-500/5 rounded-full blur-3xl bottom-1/4 right-1/4"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <span className="text-primary-400 text-base font-medium">Welcome to my portfolio</span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold mb-4 gradient-text"
          >
            Narendra Bareddy
          </motion.h1>

          {/* Title with typing animation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-2xl md:text-3xl text-gray-300 mb-6 h-20"
          >
            <TypeAnimation
              sequence={[
                'Senior Software Engineer',
                2000,
                'Java Backend Developer',
                2000,
                'Microservices Architect',
                2000,
                'Full Stack Developer',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-xl text-gray-400 mb-8 max-w-3xl mx-auto"
          >
            Building Scalable Microservices and High Performance Enterprise Systems
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            <motion.a
              href="#projects"
              whileHover={{ opacity: 0.9 }}
              className="px-6 py-2.5 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors"
            >
              View Projects
            </motion.a>
            <motion.button
              onClick={handleDownloadResume}
              whileHover={{ opacity: 0.9 }}
              className="px-6 py-2.5 bg-transparent text-primary-400 border border-gray-600 rounded-lg font-medium hover:border-primary-500 hover:bg-primary-500/10 transition-colors flex items-center gap-2"
            >
              <FaDownload size={16} />
              Resume
            </motion.button>
            <motion.a
              href="#contact"
              whileHover={{ opacity: 0.9 }}
              className="px-6 py-2.5 text-primary-400 font-medium border-b-2 border-primary-500 hover:border-primary-300 hover:text-primary-300 transition-colors"
            >
              Contact
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="flex justify-center gap-8"
          >
            <motion.a
              href="https://www.linkedin.com/in/narendrabareddy/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              className="text-gray-400 hover:text-primary-400 transition-colors"
            >
              <FaLinkedin size={28} />
            </motion.a>
            <motion.a
              href="https://github.com/narendrabareddy"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              className="text-gray-400 hover:text-primary-400 transition-colors"
            >
              <FaGithub size={28} />
            </motion.a>
            <motion.a
              href="mailto:bareddy.venkata99@gmail.com"
              whileHover={{ scale: 1.1 }}
              className="text-gray-400 hover:text-primary-400 transition-colors"
            >
              <FaEnvelope size={28} />
            </motion.a>
            <motion.a
              href="tel:+919398336034"
              whileHover={{ scale: 1.1 }}
              className="text-gray-400 hover:text-primary-400 transition-colors"
            >
              <FaPhone size={28} />
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-primary-400 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 bg-primary-400 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero

// Made with Bob
