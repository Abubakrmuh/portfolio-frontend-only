import React, { useState, useEffect, useCallback, memo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { throttle, smoothScrollTo, optimizedScrollHandler } from '../utils/navigation'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  // Optimized scroll handler with throttling
  const handleScroll = useCallback(() => {
    const isScrolled = window.scrollY > 50
    setScrolled(prevScrolled => prevScrolled !== isScrolled ? isScrolled : prevScrolled)
  }, [])

  useEffect(() => {
    const throttledScrollHandler = throttle(handleScroll, 16) // ~60fps
    const optimizedHandler = optimizedScrollHandler(throttledScrollHandler)
    
    window.addEventListener('scroll', optimizedHandler, { passive: true })
    return () => window.removeEventListener('scroll', optimizedHandler)
  }, [handleScroll])

  // Memoize nav items to prevent recreation
  const navItems = React.useMemo(() => [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ], [])

  // Optimized navigation handler
  const handleNavClick = useCallback((href) => {
    const sectionId = href.replace('#', '')
    smoothScrollTo(sectionId, 80) // Account for navbar height
    setIsOpen(false)
  }, [])

  return (
    <motion.nav
      initial={shouldReduceMotion ? false : { y: -100 }}
      animate={shouldReduceMotion ? false : { y: 0 }}
      transition={shouldReduceMotion ? {} : { duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-primary shadow-lg' : 'bg-primary'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between py-3 md:py-4">
          {/* Logo */}
          <motion.div
            whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
            className="text-xl md:text-2xl font-bold text-white font-poppins"
          >
            Abubakr
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.href)}
                className="text-white hover:opacity-80 transition-colors duration-300 font-medium text-sm xl:text-base"
              >
                {item.name}
              </button>
            ))}
            <motion.button
              whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
              onClick={() => handleNavClick('#contact')}
              className="bg-white text-primary hover:bg-gray-100 px-4 xl:px-6 py-2 rounded-lg font-semibold text-sm xl:text-base transition-colors duration-300"
            >
              Get In Touch
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-white/20 transition-colors duration-300 touch-manipulation text-white"
            aria-label="Toggle mobile menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: -20 }}
            animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? false : { opacity: 0, y: -20 }}
            transition={shouldReduceMotion ? {} : { duration: 0.2 }}
            className="lg:hidden bg-white border-t border-gray-200"
          >
            <div className="px-4 py-6 space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.href)}
                  className="block text-text hover:text-primary transition-colors duration-300 font-medium py-3 w-full text-left text-base touch-manipulation"
                >
                  {item.name}
                </button>
              ))}
              <button 
                onClick={() => handleNavClick('#contact')}
                className="btn-primary w-full mt-4 py-3 text-base touch-manipulation"
              >
                Get In Touch
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}

export default memo(Navbar)

