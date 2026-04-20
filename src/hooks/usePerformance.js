import { useEffect, useCallback, useState, useRef } from 'react'

// Performance monitoring hook
export const usePerformance = () => {
  const measurePerformance = useCallback((name, fn) => {
    if (process.env.NODE_ENV === 'development') {
      const start = performance.now()
      const result = fn()
      const end = performance.now()
      console.log(`${name} took ${end - start} milliseconds`)
      return result
    }
    return fn()
  }, [])

  const measureAsync = useCallback(async (name, fn) => {
    if (process.env.NODE_ENV === 'development') {
      const start = performance.now()
      const result = await fn()
      const end = performance.now()
      console.log(`${name} took ${end - start} milliseconds`)
      return result
    }
    return fn()
  }, [])

  return { measurePerformance, measureAsync }
}

// Intersection Observer hook for lazy loading
export const useIntersectionObserver = (callback, options = {}) => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            callback(entry)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '50px',
        ...options
      }
    )

    return () => observer.disconnect()
  }, [callback, options])

  return observer
}

// Debounce hook for performance
export const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

// Throttle hook for performance
export const useThrottle = (value, delay) => {
  const [throttledValue, setThrottledValue] = useState(value)
  const lastExecuted = useRef(Date.now())

  useEffect(() => {
    if (Date.now() >= lastExecuted.current + delay) {
      lastExecuted.current = Date.now()
      setThrottledValue(value)
    } else {
      const timer = setTimeout(() => {
        lastExecuted.current = Date.now()
        setThrottledValue(value)
      }, delay)

      return () => clearTimeout(timer)
    }
  }, [value, delay])

  return throttledValue
}
