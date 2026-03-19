'use client'

import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      icon: FaLinkedin,
      href: 'https://www.linkedin.com/in/narendrabareddy/',
      label: 'LinkedIn'
    },
    {
      icon: FaGithub,
      href: 'https://github.com/narendrabareddy',
      label: 'GitHub'
    },
    {
      icon: FaEnvelope,
      href: 'mailto:bareddy.venkata99@gmail.com',
      label: 'Email'
    }
  ]

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ]

  return (
    <footer className="bg-dark-900 border-t border-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xl font-bold gradient-text-rainbow mb-4"
            >
              Narendra Bareddy
            </motion.h3>
            <p className="text-gray-400 mb-4 text-sm">
              Senior Software Engineer specializing in building scalable microservices and enterprise systems.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                const socialColors = ['text-cyan-400', 'text-purple-400', 'text-pink-400']
                const color = socialColors[index % socialColors.length]
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    whileHover={{ scale: 1.2 }}
                    className={`p-2.5 rounded border border-gray-700/50 hover:border-current ${color} bg-gray-800/30 hover:bg-gray-700/50 transition-all`}
                  >
                    <Icon size={16} />
                  </motion.a>
                )
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold gradient-text-vibrant mb-4 text-sm">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold gradient-text-rainbow mb-4 text-sm">Contact</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a
                  href="mailto:bareddy.venkata99@gmail.com"
                  className="hover:text-cyan-400 transition-colors"
                >
                  bareddy.venkata99@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+919398336034"
                  className="hover:text-purple-400 transition-colors"
                >
                  +91 9398336034
                </a>
              </li>
              <li className="text-pink-400">India</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-xs text-center md:text-left">
              © {currentYear} Narendra Bareddy. All rights reserved.
            </p>
            <p className="text-gray-400 text-xs flex items-center gap-1">
              Built with <FaHeart className="text-red-500" size={12} /> using Next.js & Tailwind CSS
            </p>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        whileHover={{ scale: 1.15 }}
        className="fixed bottom-8 right-8 p-3 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all z-40"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </motion.button>
    </footer>
  )
}

export default Footer

// Made with Bob
