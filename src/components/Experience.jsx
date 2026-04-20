import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin } from 'lucide-react'
import { experience } from '../constants/projects'

const Experience = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6
      }
    }
  }

  return (
    <section id="experience" className="section-padding bg-section">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text mb-4 sm:mb-6">
            My <span className="text-primary">Experience</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            A journey through my professional experience and the projects I've been proud to work on.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {/* Timeline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative"
          >
            {/* Timeline Line */}
            <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-0.5 bg-primary bg-opacity-30"></div>

            {experience.map((exp, index) => (
              <motion.div
                key={exp.id}
                variants={itemVariants}
                className="relative flex items-start mb-8 sm:mb-12 last:mb-0"
              >
                {/* Timeline Dot */}
                <div className="relative z-10 flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 bg-primary rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white text-lg sm:text-2xl">{exp.icon}</span>
                </div>

                {/* Content */}
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  className="ml-6 sm:ml-8 bg-white p-4 sm:p-6 lg:p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex-1"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 sm:mb-4">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-text mb-1">{exp.title}</h3>
                      <div className="flex items-center text-primary font-semibold mb-2 text-sm sm:text-base">
                        <Briefcase size={14} className="mr-1 sm:mr-2 sm:w-4 sm:h-4" />
                        {exp.company}
                      </div>
                    </div>
                    <div className="flex items-center text-gray-500 text-xs sm:text-sm">
                      <Calendar size={14} className="mr-1 sm:mr-2 sm:w-4 sm:h-4" />
                      {exp.period}
                    </div>
                  </div>

                  <p className="text-gray-600 leading-relaxed text-sm sm:text-base mb-3 sm:mb-4">
                    {exp.description}
                  </p>

                  {/* Skills/Tech used */}
                  <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-100">
                    <div className="flex flex-wrap gap-1 sm:gap-2">
                      {index === 0 && ['React', 'Node.js','Express.js', 'MySQL'].map((skill) => (
                        <span
                          key={skill}
                          className="px-2 sm:px-3 py-1 bg-primary bg-opacity-10 text-primary rounded-full text-xs sm:text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                      {index === 1 && ['MERN Stack', 'Agile', 'Git', 'APIs'].map((skill) => (
                        <span
                          key={skill}
                          className="px-2 sm:px-3 py-1 bg-primary bg-opacity-10 text-primary rounded-full text-xs sm:text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                      {index === 2 && ['Web Development', 'Community', 'Leadership'].map((skill) => (
                        <span
                          key={skill}
                          className="px-2 sm:px-3 py-1 bg-primary bg-opacity-10 text-primary rounded-full text-xs sm:text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center mt-12 sm:mt-16"
          >
            <div className="bg-gradient-to-r from-primary to-accent p-6 sm:p-8 rounded-2xl text-white">
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Ready to Work Together?</h3>
              <p className="text-base sm:text-lg mb-4 sm:mb-6 opacity-90">
                I'm always excited to take on new challenges and create amazing web experiences.
              </p>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-primary px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 inline-block text-sm sm:text-base touch-manipulation"
              >
                Let's Connect
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Experience

