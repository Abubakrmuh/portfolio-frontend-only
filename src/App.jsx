import React, { Suspense, lazy, memo } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ErrorBoundary from './components/ErrorBoundary'

// Lazy load components with better error handling
const About = lazy(() => 
  import('./components/About').catch(() => ({
    default: () => <div className="section-padding">About section loading...</div>
  }))
)

const Projects = lazy(() => 
  import('./components/Projects').catch(() => ({
    default: () => <div className="section-padding">Projects section loading...</div>
  }))
)

const Experience = lazy(() => 
  import('./components/Experience').catch(() => ({
    default: () => <div className="section-padding">Experience section loading...</div>
  }))
)

const Contact = lazy(() => 
  import('./components/Contact').catch(() => ({
    default: () => <div className="section-padding">Contact section loading...</div>
  }))
)

const Footer = lazy(() => 
  import('./components/Footer').catch(() => ({
    default: () => <div className="bg-text text-white py-8">Footer loading...</div>
  }))
)

// Lazy load ChatWidget only when needed
const ChatWidget = lazy(() => 
  import('./components/ai/ChatWidget').catch(() => ({
    default: () => null
  }))
)

// Optimized loading component
const LoadingSpinner = memo(() => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary to-accent">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
  </div>
))

LoadingSpinner.displayName = 'LoadingSpinner'

// Optimized section loading component
const SectionLoader = memo(() => (
  <div className="section-padding">
    <div className="container-custom">
      <div className="animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
        <div className="h-4 bg-gray-200 rounded w-2/3 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
      </div>
    </div>
  </div>
))

SectionLoader.displayName = 'SectionLoader'

// Main App component with performance optimizations
const App = memo(() => {
  return (
    <ErrorBoundary>
      <div className="App">
        {/* Critical above-the-fold content loads immediately */}
        <Navbar />
        <Hero />
        
        {/* Below-the-fold content loads lazily */}
        <Suspense fallback={<SectionLoader />}>
          <About />
        </Suspense>
        
        <Suspense fallback={<SectionLoader />}>
          <Projects />
        </Suspense>
        
        <Suspense fallback={<SectionLoader />}>
          <Experience />
        </Suspense>
        
        <Suspense fallback={<SectionLoader />}>
          <Contact />
        </Suspense>
        
        <Suspense fallback={<SectionLoader />}>
          <Footer />
        </Suspense>
        
        {/* AI Chat loads last as it's not critical */}
        <Suspense fallback={null}>
          <ChatWidget />
        </Suspense>
      </div>
    </ErrorBoundary>
  )
})

App.displayName = 'App'

export default App