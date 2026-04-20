import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react'

const Hero = () => {
  const [currentText, setCurrentText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  
  // Respect user's motion preferences
  const shouldReduceMotion = useReducedMotion()
  
  // Memoize texts array to prevent recreation
  const texts = useMemo(() => [
    'Full Stack Developer',
    'MERN Stack Expert', 
    'Problem Solver',
    'Tech Enthusiast'
  ], [])
  
  useEffect(() => {
    const timeout = setTimeout(() => {
      const current = texts[currentIndex]
      
      if (isDeleting) {
        setCurrentText(current.substring(0, currentText.length - 1))
      } else {
        setCurrentText(current.substring(0, currentText.length + 1))
      }
      
      if (!isDeleting && currentText === current) {
        setTimeout(() => setIsDeleting(true), 2000)
      } else if (isDeleting && currentText === '') {
        setIsDeleting(false)
        setCurrentIndex((prevIndex) => (prevIndex + 1) % texts.length)
      }
    }, isDeleting ? 50 : 100)
    
    return () => clearTimeout(timeout)
  }, [currentText, currentIndex, isDeleting, texts])
  // Optimized scroll function with useCallback
  const scrollToSection = useCallback((sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ 
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start'
      })
    }
  }, [shouldReduceMotion])

  const base = import.meta?.env?.BASE_URL || '/'

  return (
    <section id="home" className="min-h-screen bg-white flex items-center relative overflow-hidden pt-20 px-4 sm:px-6 lg:px-8">
      <div className="container-custom max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="text-text text-center lg:text-left">
          {/* Greeting */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-poppins mb-6 leading-tight">
            Hi, I'm <span className="text-primary">Abubakr</span> 👋
          </h1>

          {/* Typing Animation */}
          <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-6 min-h-[2rem]">
            <span className="text-text">
              {currentText}
              <span className={shouldReduceMotion ? "" : "animate-pulse"}>|</span>
            </span>
          </div>

          {/* Description */}
          <p className="text-lg sm:text-xl mb-10 text-text/80 leading-relaxed">
            I create amazing web experiences with modern technologies. 
            Passionate about building scalable applications and solving real-world problems.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
            <button
              onClick={() => scrollToSection('projects')}
              className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-accent transition-colors duration-200 shadow-md w-full sm:w-auto"
            >
              View My Work
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="border-2 border-primary text-primary bg-white px-8 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors duration-200 w-full sm:w-auto"
            >
              Contact Me
            </button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center lg:justify-start gap-3">
            {useMemo(() => [
              { icon: Github, href: 'https://github.com/Abubakrmuh', label: 'GitHub' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/abubakr-muhammad-918276395/', label: 'LinkedIn' },
              
              { icon: Mail, href: 'https://mail.google.com/mail/?view=cm&fs=1&to=bukar1601@gmail.com', label: 'Email' }
            ], []).map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border-2 border-primary/20 rounded-lg hover:border-primary/40 hover:scale-105 transition-all duration-200"
                aria-label={label}
              >
                <Icon size={22} className="text-primary" />
              </a>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center lg:justify-end self-center order-first lg:order-last">
          <img
            src={`${base}img/Hero-2.png`}
            alt="Abubakr"
            className="w-full max-w-md lg:max-w-xl h-auto object-contain"
            loading="eager"
            decoding="async"
            fetchpriority="high"
            sizes="(min-width: 1024px) 512px, 100vw"
          />
        </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <button
          onClick={() => scrollToSection('about')}
          className="text-text hover:text-primary transition-colors duration-200"
          aria-label="Scroll to about section"
        >
          <ChevronDown size={32} />
        </button>
      </div>
    </section>
  )
}

export default Hero
