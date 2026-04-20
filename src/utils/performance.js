// Performance monitoring utilities
export class PerformanceMonitor {
  constructor() {
    this.metrics = {}
    this.observers = []
  }

  // Measure page load performance
  measurePageLoad() {
    if (typeof window === 'undefined') return

    window.addEventListener('load', () => {
      const navigation = performance.getEntriesByType('navigation')[0]
      
      this.metrics = {
        // Core Web Vitals
        LCP: this.getLCP(),
        FID: this.getFID(),
        CLS: this.getCLS(),
        
        // Page load metrics
        domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
        loadComplete: navigation.loadEventEnd - navigation.loadEventStart,
        firstPaint: this.getFirstPaint(),
        firstContentfulPaint: this.getFirstContentfulPaint(),
        
        // Resource metrics
        totalResources: performance.getEntriesByType('resource').length,
        totalSize: this.calculateTotalSize(),
        
        // Timing metrics
        dns: navigation.domainLookupEnd - navigation.domainLookupStart,
        tcp: navigation.connectEnd - navigation.connectStart,
        request: navigation.responseEnd - navigation.requestStart,
        response: navigation.responseEnd - navigation.responseStart
      }

      console.log('Performance Metrics:', this.metrics)
      this.sendMetrics()
    })
  }

  // Get Largest Contentful Paint
  getLCP() {
    return new Promise((resolve) => {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries()
        const lastEntry = entries[entries.length - 1]
        resolve(lastEntry.startTime)
      })
      observer.observe({ entryTypes: ['largest-contentful-paint'] })
    })
  }

  // Get First Input Delay
  getFID() {
    return new Promise((resolve) => {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries()
        const firstEntry = entries[0]
        resolve(firstEntry.processingStart - firstEntry.startTime)
      })
      observer.observe({ entryTypes: ['first-input'] })
    })
  }

  // Get Cumulative Layout Shift
  getCLS() {
    return new Promise((resolve) => {
      let clsValue = 0
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) {
            clsValue += entry.value
          }
        }
        resolve(clsValue)
      })
      observer.observe({ entryTypes: ['layout-shift'] })
    })
  }

  // Get First Paint
  getFirstPaint() {
    const paintEntries = performance.getEntriesByType('paint')
    const fpEntry = paintEntries.find(entry => entry.name === 'first-paint')
    return fpEntry ? fpEntry.startTime : 0
  }

  // Get First Contentful Paint
  getFirstContentfulPaint() {
    const paintEntries = performance.getEntriesByType('paint')
    const fcpEntry = paintEntries.find(entry => entry.name === 'first-contentful-paint')
    return fcpEntry ? fcpEntry.startTime : 0
  }

  // Calculate total resource size
  calculateTotalSize() {
    const resources = performance.getEntriesByType('resource')
    return resources.reduce((total, resource) => {
      return total + (resource.transferSize || 0)
    }, 0)
  }

  // Send metrics to analytics
  sendMetrics() {
    if (process.env.NODE_ENV === 'production') {
      // Send to your analytics service
      fetch('/api/analytics/performance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          metrics: this.metrics,
          url: window.location.href,
          timestamp: Date.now()
        })
      }).catch(error => {
        console.error('Failed to send performance metrics:', error)
      })
    }
  }

  // Monitor component render performance
  measureComponent(name, renderFn) {
    const start = performance.now()
    const result = renderFn()
    const end = performance.now()
    
    console.log(`${name} render took ${end - start} milliseconds`)
    return result
  }

  // Monitor async operations
  async measureAsync(name, asyncFn) {
    const start = performance.now()
    const result = await asyncFn()
    const end = performance.now()
    
    console.log(`${name} took ${end - start} milliseconds`)
    return result
  }

  // Clean up observers
  cleanup() {
    this.observers.forEach(observer => observer.disconnect())
    this.observers = []
  }
}

// Image optimization utilities
export const optimizeImage = (src, width, height, quality = 80) => {
  // Add image optimization parameters
  const params = new URLSearchParams({
    w: width.toString(),
    h: height.toString(),
    q: quality.toString(),
    f: 'auto'
  })
  
  return `${src}?${params.toString()}`
}

// Lazy loading utility
export const lazyLoadImage = (img, src) => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const image = entry.target
        image.src = src
        image.classList.remove('lazy')
        observer.unobserve(image)
      }
    })
  }, {
    rootMargin: '50px'
  })
  
  observer.observe(img)
}

// Debounce utility for performance
export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Throttle utility for performance
export const throttle = (func, limit) => {
  let inThrottle
  return function executedFunction(...args) {
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

// Create performance monitor instance
export const performanceMonitor = new PerformanceMonitor()

// Initialize performance optimizations
export const initPerformanceOptimizations = () => {
  if (typeof window !== 'undefined') {
    // Initialize performance monitoring
    performanceMonitor.measurePageLoad()
    
    // Initialize service worker if available
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then(registration => {
          console.log('Service Worker registered successfully')
        })
        .catch(error => {
          console.log('Service Worker registration failed:', error)
        })
    }
    
    // Preload critical resources
    const preloadCriticalResources = () => {
      const criticalImages = [
        // Add any critical images here
      ]
      
      criticalImages.forEach(src => {
        const link = document.createElement('link')
        link.rel = 'preload'
        link.as = 'image'
        link.href = src
        document.head.appendChild(link)
      })
    }
    
    // Run preloading after DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', preloadCriticalResources)
    } else {
      preloadCriticalResources()
    }
  }
}