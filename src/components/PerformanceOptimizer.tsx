'use client'

import { useEffect } from 'react'

export default function PerformanceOptimizer() {
  useEffect(() => {
    // Preload critical resources
    const preloadLinks = [
      { href: '/fonts/inter.woff2', as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' }
    ]

    preloadLinks.forEach(link => {
      const linkElement = document.createElement('link')
      linkElement.rel = 'preload'
      linkElement.href = link.href
      linkElement.as = link.as
      if (link.type) linkElement.type = link.type
      if (link.crossOrigin) linkElement.crossOrigin = link.crossOrigin
      document.head.appendChild(linkElement)
    })

    // Optimize scroll performance
    let ticking = false
    const optimizedScrollHandler = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          // Scroll handling logic here
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', optimizedScrollHandler, { passive: true })

    // Cleanup
    return () => {
      window.removeEventListener('scroll', optimizedScrollHandler)
    }
  }, [])

  return null
}
