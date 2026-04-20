// Optimized navigation utility for smooth scrolling and performance

// Throttle function to limit scroll event frequency
export const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  }
}

// Optimized smooth scroll function
export const smoothScrollTo = (elementId, offset = 0) => {
  const element = document.getElementById(elementId);
  if (!element) return;

  const elementPosition = element.offsetTop;
  const offsetPosition = elementPosition - offset;

  // Use native smooth scrolling with fallback
  if ('scrollBehavior' in document.documentElement.style) {
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  } else {
    // Fallback for browsers that don't support smooth scroll
    window.scrollTo(0, offsetPosition);
  }
}

// Intersection Observer for section visibility
export const createSectionObserver = (callback, options = {}) => {
  const defaultOptions = {
    root: null,
    rootMargin: '-50% 0px -50% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver(callback, { ...defaultOptions, ...options });
  return observer;
}

// Preload section content for faster navigation
export const preloadSection = (sectionId) => {
  const element = document.getElementById(sectionId);
  if (element) {
    // Trigger any lazy-loaded content in the section
    const lazyImages = element.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => {
      if (img.dataset.src) {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
      }
    });
  }
}

// Optimized scroll handler with requestAnimationFrame
export const optimizedScrollHandler = (callback) => {
  let ticking = false;
  
  return function(event) {
    if (!ticking) {
      requestAnimationFrame(() => {
        callback(event);
        ticking = false;
      });
      ticking = true;
    }
  };
}

