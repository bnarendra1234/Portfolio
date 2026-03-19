'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { 
  FaJava, 
  FaReact, 
  FaAngular, 
  FaDocker, 
  FaAws, 
  FaGitAlt,
  FaDatabase
} from 'react-icons/fa'
import {
  SiSpringboot,
  SiMongodb,
  SiMysql,
  SiKubernetes,
  SiApachekafka,
  SiJenkins,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiApachemaven
} from 'react-icons/si'
import { DiCss3 } from 'react-icons/di'

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const skillCategories = [
    {
      title: 'Backend',
      skills: [
        { name: 'Java', icon: FaJava },
        { name: 'Spring Boot', icon: SiSpringboot },
        { name: 'Microservices', icon: FaDatabase },
        { name: 'REST APIs', icon: FaDatabase },
        { name: 'JPA', icon: FaDatabase },
        { name: 'Spring AI', icon: SiSpringboot },
      ]
    },
    {
      title: 'Frontend',
      skills: [
        { name: 'Angular', icon: FaAngular },
        { name: 'JavaScript', icon: SiJavascript },
        { name: 'TypeScript', icon: SiTypescript },
        { name: 'React', icon: FaReact },
        { name: 'HTML5', icon: SiHtml5 },
        { name: 'CSS3', icon: DiCss3 },
      ]
    },
    {
      title: 'Databases',
      skills: [
        { name: 'MySQL', icon: SiMysql },
        { name: 'MongoDB', icon: SiMongodb },
        { name: 'Oracle', icon: FaDatabase },
        { name: 'NoSQL', icon: FaDatabase },
      ]
    },
    {
      title: 'DevOps & Cloud',
      skills: [
        { name: 'Docker', icon: FaDocker },
        { name: 'Kubernetes', icon: SiKubernetes },
        { name: 'AWS', icon: FaAws },
        { name: 'Jenkins', icon: SiJenkins },
        { name: 'CI/CD', icon: FaGitAlt },
      ]
    },
    {
      title: 'Tools & Others',
      skills: [
        { name: 'Git', icon: FaGitAlt },
        { name: 'Maven', icon: SiApachemaven },
        { name: 'Kafka', icon: SiApachekafka },
        { name: 'Dynatrace', icon: FaDatabase },
        { name: 'Agile/Scrum', icon: FaDatabase },
      ]
    }
  ]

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <section id="skills" className="section-padding bg-dark-950">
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
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <div className="section-title-underline mx-auto"></div>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Expertise across the full technology stack
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, categoryIndex) => {
              const categoryColors = [
                { bg: 'bg-gradient-cyan', text: 'text-cyan-400', border: 'border-cyan-500/30' },
                { bg: 'bg-gradient-purple', text: 'text-purple-400', border: 'border-purple-500/30' },
                { bg: 'bg-gradient-pink', text: 'text-pink-400', border: 'border-pink-500/30' },
                { bg: 'bg-gradient-multi', text: 'text-orange-400', border: 'border-orange-500/30' },
                { bg: 'bg-gradient-cyan', text: 'text-cyan-400', border: 'border-cyan-500/30' },
              ]
              const color = categoryColors[categoryIndex % categoryColors.length]
              return (
                <motion.div
                  key={category.title}
                  variants={containerVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  className={`${color.bg} p-6 card-hover rounded-lg border ${color.border} transition-all duration-300`}
                  whileHover={{ boxShadow: '0 0 30px rgba(14, 165, 233, 0.2)' }}
                >
                  <h3 className={`text-lg font-bold ${color.text} mb-5`}>{category.title}</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {category.skills.map((skill, skillIndex) => {
                      const Icon = skill.icon
                      return (
                        <motion.div
                          key={skill.name}
                          variants={itemVariants}
                          className="flex items-center gap-2 p-3 bg-dark-900/70 rounded border border-gray-700/50 hover:border-current transition-all hover:bg-dark-800/70 group"
                          whileHover={{ scale: 1.05, y: -2 }}
                        >
                          <Icon className={`${color.text} text-lg flex-shrink-0 group-hover:scale-125 transition-transform`} />
                          <span className="text-gray-300 font-medium text-xs truncate group-hover:text-gray-100">{skill.name}</span>
                        </motion.div>
                      )
                    })}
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

export default Skills

// Made with Bob
