import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { 
  Code, 
  Database, 
  Globe, 
  Users, 
  Award, 
  TrendingUp, 
  Clock, 
  CheckCircle,
  Star,
  Zap,
  Shield,
  Rocket
} from 'lucide-react'
import { skills } from '../constants/projects'

const About = () => {
  const shouldReduceMotion = useReducedMotion()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6
      }
    }
  }

  const iconMap = {
    'React': Code,
    'Node.js': Code,
    'JavaScript': Code,
    'MySQL': Database,
    'Express.js': Code,
    'HTML/CSS': Globe,
    'Tailwind CSS': Globe,
    'Git': Code,
    'TypeScript': Code,
    'jQuery': Code,
    'Bootstrap': Code,
    'Media Query': Code,
  }

  const achievements = [
    { icon: Award, label: "Projects Completed", value: "10+" },
    { icon: TrendingUp, label: "Months of Experience", value: "7+" },
    { icon: Star, label: "Client Satisfaction", value: "100%" },
    { icon: CheckCircle, label: "On-Time Delivery", value: "95%" }
  ]

  const values = [
    {
      icon: Zap,
      title: "Performance First",
      description: "Optimized, fast-loading applications that provide exceptional user experiences."
    },
    {
      icon: Shield,
      title: "Security Focused",
      description: "Building secure, scalable solutions with industry best practices."
    },
    {
      icon: Rocket,
      title: "Innovation Driven",
      description: "Staying ahead with cutting-edge technologies and modern development practices."
    }
  ]

  return (
    <section id="about" className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="container-custom">
        {/* Header Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-12 sm:mb-16"
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
              About <span className="text-primary">Me</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed px-4">
              Passionate Full Stack Developer crafting exceptional digital experiences 
              with modern technologies and innovative solutions.
            </p>
          </motion.div>
        </motion.div>

        {/* Main Content Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid lg:grid-cols-3 gap-8 lg:gap-12 mb-12 sm:mb-16"
        >
          {/* Professional Image & Story */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <div className="relative mb-6 sm:mb-8">
              <div className="w-full h-64 sm:h-80 lg:h-96 bg-gradient-to-br from-primary via-accent to-primary rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden">
                <div className="text-6xl sm:text-8xl opacity-80">👨‍💻</div>
              </div>
              <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 w-12 h-12 sm:w-16 sm:h-16 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
                <Rocket size={20} className="text-white sm:w-6 sm:h-6" />
              </div>
            </div>
            
            <div className="space-y-4 sm:space-y-6">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900">Abubakr Muhammad</h3>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                A dedicated Full Stack Developer with expertise in the MERN stack, 
                specializing in creating scalable web applications and delivering 
                exceptional user experiences.
              </p>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                I believe in clean code, performance optimization, and continuous 
                learning. My passion lies in transforming complex problems into 
                elegant, user-friendly solutions.
              </p>
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8">Professional Achievements</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.label}
                  variants={itemVariants}
                  whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                  className="bg-white p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
                >
                  <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-primary bg-opacity-10 rounded-lg mb-3 sm:mb-4 mx-auto">
                    <achievement.icon size={20} className="text-primary sm:w-6 sm:h-6" />
                  </div>
                  <div className="text-center">
                    <div className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">{achievement.value}</div>
                    <div className="text-xs sm:text-sm text-gray-600">{achievement.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Skills Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-12 sm:mb-16"
        >
          <motion.div variants={itemVariants} className="text-center mb-8 sm:mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">Technical Expertise</h3>
            <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base px-4">
              Proficient in modern web technologies with a focus on performance, 
              scalability, and user experience.
            </p>
          </motion.div>

          <motion.div variants={containerVariants} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {skills.map((skill, index) => {
              const IconComponent = iconMap[skill.name] || Code
              return (
                <motion.div
                  key={skill.name}
                  variants={itemVariants}
                  whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
                  className="bg-white p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
                >
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className="flex items-center">
                      <div className="p-2 bg-primary bg-opacity-10 rounded-lg mr-2 sm:mr-3">
                        <IconComponent size={16} className="text-primary sm:w-5 sm:h-5" />
                      </div>
                      <span className="font-semibold text-gray-900 text-sm sm:text-base">{skill.name}</span>
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-primary">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: shouldReduceMotion ? 0 : 1.2, delay: index * 0.1 }}
                      className="bg-gradient-to-r from-primary to-accent h-2 rounded-full"
                    />
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </motion.div>

        {/* Values Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-12 sm:mb-16"
        >
          <motion.div variants={itemVariants} className="text-center mb-8 sm:mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">Core Values</h3>
            <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base px-4">
              The principles that guide my development approach and client relationships.
            </p>
          </motion.div>

          <motion.div variants={containerVariants} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                variants={itemVariants}
                whileHover={shouldReduceMotion ? {} : { y: -5 }}
                className="bg-white p-6 sm:p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 text-center"
              >
                <div className="flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-primary bg-opacity-10 rounded-full mb-4 sm:mb-6 mx-auto">
                  <value.icon size={24} className="text-primary sm:w-7 sm:h-7" />
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">{value.title}</h4>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center"
        >
          <motion.div variants={itemVariants} className="mb-6 sm:mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Technologies I Work With</h3>
            <p className="text-gray-600 text-sm sm:text-base px-4">Modern tools and frameworks for building exceptional applications</p>
          </motion.div>
          
          <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-2 sm:gap-4">
            {['React', 'Node.js', 'JavaScript', 'TypeScript', 'MySQL', 'Express.js', 'Tailwind CSS', 'Git', 'jQuery'].map((tech) => (
              <motion.div
                key={tech}
                whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                className="px-3 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-primary to-accent text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300 text-xs sm:text-sm"
              >
                {tech}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About

