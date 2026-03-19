'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub, FaMapMarkerAlt } from 'react-icons/fa'

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission - can integrate with email service
    console.log('Form submitted:', formData)
    alert('Thank you for your message! I will get back to you soon.')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const contactInfo = [
    {
      icon: FaEnvelope,
      label: 'Email',
      value: 'bareddy.venkata99@gmail.com',
      link: 'mailto:bareddy.venkata99@gmail.com'
    },
    {
      icon: FaPhone,
      label: 'Phone',
      value: '+91 9398336034',
      link: 'tel:+919398336034'
    },
    {
      icon: FaLinkedin,
      label: 'LinkedIn',
      value: 'narendrabareddy',
      link: 'https://www.linkedin.com/in/narendrabareddy/'
    },
    {
      icon: FaGithub,
      label: 'GitHub',
      value: 'narendrabareddy',
      link: 'https://github.com/narendrabareddy'
    },
    {
      icon: FaMapMarkerAlt,
      label: 'Location',
      value: 'India',
      link: null
    }
  ]

  return (
    <section id="contact" className="section-padding bg-dark-900/50">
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
              Get In <span className="gradient-text">Touch</span>
            </h2>
            <div className="section-title-underline mx-auto"></div>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Let's discuss your next project or opportunity
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-xl font-bold gradient-text-vibrant mb-6">Contact Information</h3>
              <p className="text-gray-300 mb-8 leading-relaxed text-sm">
                Feel free to reach out for collaborations and opportunities.
              </p>

              <div className="space-y-3">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon
                  const contactColors = ['text-cyan-400', 'text-purple-400', 'text-pink-400']
                  const accentColor = contactColors[index % contactColors.length]
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                      whileHover={{ x: 4 }}
                      className={`bg-gradient-multi p-3 flex items-center gap-3 rounded-lg border border-gray-700/50 hover:border-gray-600/80 transition-all`}
                    >
                      <div className={`p-2 bg-gray-800/50 rounded ${accentColor}`}>
                        <Icon className={`${accentColor} text-lg`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-gray-400 text-xs">{info.label}</p>
                        {info.link ? (
                          <a
                            href={info.link}
                            target={info.link.startsWith('http') ? '_blank' : undefined}
                            rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className={`${accentColor} hover:brightness-125 transition-all font-medium text-sm truncate`}
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className={`${accentColor} font-medium text-sm`}>{info.value}</p>
                        )}
                      </div>
                    </motion.div>
                  )
                })}
              </div>

              {/* Social Links */}
              <div className="mt-8">
                <h4 className="font-semibold gradient-text-rainbow mb-3">Connect With Me</h4>
                <div className="flex gap-3">
                  <motion.a
                    href="https://www.linkedin.com/in/narendrabareddy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15 }}
                    className="p-3 bg-gradient-cyan rounded-lg border border-gray-700/50 hover:border-cyan-500/50 text-cyan-400 hover:shadow-lg transition-all"
                  >
                    <FaLinkedin className="text-lg" />
                  </motion.a>
                  <motion.a
                    href="https://github.com/narendrabareddy"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15 }}
                    className="p-3 bg-gradient-purple rounded-lg border border-gray-700/50 hover:border-purple-500/50 text-purple-400 hover:shadow-lg transition-all"
                  >
                    <FaGithub className="text-lg" />
                  </motion.a>
                  <motion.a
                    href="mailto:bareddy.venkata99@gmail.com"
                    whileHover={{ scale: 1.15 }}
                    className="p-3 bg-gradient-pink rounded-lg border border-gray-700/50 hover:border-pink-500/50 text-pink-400 hover:shadow-lg transition-all"
                  >
                    <FaEnvelope className="text-lg" />
                  </motion.a>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <form onSubmit={handleSubmit} className="space-y-4 bg-gradient-multi p-6 rounded-lg border border-gray-700/50">
                <h3 className="text-xl font-bold gradient-text-rainbow mb-6">Send Me a Message</h3>
                
                <div>
                  <label htmlFor="name" className="block text-xs font-medium text-cyan-400 mb-1.5 uppercase tracking-wide">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 bg-dark-900/50 border border-gray-800/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors focus:ring-1 focus:ring-cyan-500/30"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-purple-400 mb-1.5 uppercase tracking-wide">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 bg-dark-900/50 border border-gray-800/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors focus:ring-1 focus:ring-purple-500/30"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-medium text-pink-400 mb-1.5 uppercase tracking-wide">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 bg-dark-900/50 border border-gray-800/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 transition-colors focus:ring-1 focus:ring-pink-500/30"
                    placeholder="Project Inquiry"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-medium text-orange-400 mb-1.5 uppercase tracking-wide">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-2.5 bg-dark-900/50 border border-gray-800/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors resize-none focus:ring-1 focus:ring-orange-500/30"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  className="w-full px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white rounded-lg font-medium shadow-lg hover:shadow-xl transition-all mt-2"
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact

// Made with Bob
