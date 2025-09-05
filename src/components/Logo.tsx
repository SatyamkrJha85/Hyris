'use client'

import { motion } from 'framer-motion'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
  className?: string
}

export default function Logo({ size = 'md', showText = true, className = '' }: LogoProps) {
  const sizeClasses = {
    sm: 'w-20 sm:w-24 h-6 sm:h-8',
    md: 'w-28 sm:w-32 h-8 sm:h-10',
    lg: 'w-36 sm:w-40 h-10 sm:h-12'
  }

  const iconSizes = {
    sm: { width: 24, height: 8 },
    md: { width: 32, height: 10 },
    lg: { width: 40, height: 12 }
  }

  const textSizes = {
    sm: { fontSize: 8, taglineSize: 5 },
    md: { fontSize: 12, taglineSize: 7 },
    lg: { fontSize: 16, taglineSize: 9 }
  }

  const currentSize = sizeClasses[size]
  const iconSize = iconSizes[size]
  const textSize = textSizes[size]

  return (
    <motion.div 
      className={`flex items-center space-x-3 ${className}`}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
    >
      {/* Logo Icon */}
      <div className={`${currentSize} flex-shrink-0`}>
        <svg 
          width={iconSize.width} 
          height={iconSize.height} 
          viewBox="0 0 32 10" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{stopColor:'#3B82F6', stopOpacity:1}} />
              <stop offset="100%" style={{stopColor:'#8B5CF6', stopOpacity:1}} />
            </linearGradient>
          </defs>
          
          {/* H shape */}
          <rect x="2" y="1" width="2" height="8" fill="url(#logoGradient)" rx="1"/>
          <rect x="2" y="4" width="8" height="2" fill="url(#logoGradient)" rx="1"/>
          <rect x="8" y="1" width="2" height="8" fill="url(#logoGradient)" rx="1"/>
          
          {/* Growth arrow */}
          <path d="M12 2 L15 5 L13.5 5 L13.5 6.5 L10.5 6.5 L10.5 5 L9 5 Z" fill="url(#logoGradient)"/>
          
          {/* Accent dots */}
          <circle cx="18" cy="3" r="0.8" fill="url(#logoGradient)" opacity="0.6"/>
          <circle cx="20" cy="5" r="0.5" fill="url(#logoGradient)" opacity="0.4"/>
          <circle cx="18" cy="7" r="0.8" fill="url(#logoGradient)" opacity="0.6"/>
        </svg>
      </div>

      {/* Company Text */}
      {showText && (
        <div className="flex flex-col">
          <span className={`font-bold ${className.includes('text-white') ? 'text-white' : 'text-gray-900 dark:text-white'}`} style={{ fontSize: `${textSize.fontSize}px` }}>
            HYRIS
          </span>
          <span className={`font-medium ${className.includes('text-white') ? 'text-gray-300' : 'text-gray-600 dark:text-gray-400'}`} style={{ fontSize: `${textSize.taglineSize}px` }}>
            Strategic Growth
          </span>
        </div>
      )}
    </motion.div>
  )
}
