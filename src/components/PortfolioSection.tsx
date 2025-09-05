'use client'

import { motion } from 'framer-motion'
import { Play, ExternalLink, Calendar, Users, TrendingUp, Award } from 'lucide-react'

export default function PortfolioSection() {
  const caseStudies = [
    {
      id: 1,
      title: 'GreenTech Innovations',
      category: 'Startup Growth',
      description: 'Transformed a clean energy startup from concept to $8M Series A funding in just 3 months.',
      image: '/api/placeholder/600/400',
      results: [
        { metric: 'Funding Raised', value: '$8M', icon: TrendingUp },
        { metric: 'Time to Market', value: '3 Months', icon: Calendar },
        { metric: 'Team Growth', value: '15+ Hires', icon: Users }
      ],
      tags: ['PitchLab', 'Growth Strategy', 'Investor Relations'],
      color: 'from-green-500 to-green-600'
    },
    {
      id: 2,
      title: 'Future Retail',
      category: 'Corporate Innovation',
      description: 'Launched two successful new product lines within a year using our innovation framework.',
      image: '/api/placeholder/600/400',
      results: [
        { metric: 'New Products', value: '2 Lines', icon: Award },
        { metric: 'Revenue Growth', value: '+150%', icon: TrendingUp },
        { metric: 'Market Share', value: '+25%', icon: Users }
      ],
      tags: ['Business Consulting', 'Product Strategy', 'Market Analysis'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 3,
      title: 'TechHorizon',
      category: 'Growth Acceleration',
      description: 'Doubled lead conversion rate while reducing CAC by 40% through growth hacking techniques.',
      image: '/api/placeholder/600/400',
      results: [
        { metric: 'Conversion Rate', value: '+100%', icon: TrendingUp },
        { metric: 'CAC Reduction', value: '-40%', icon: TrendingUp },
        { metric: 'ROI Improvement', value: '+300%', icon: Award }
      ],
      tags: ['Growth Hacking', 'Performance Analytics', 'Digital Strategy'],
      color: 'from-purple-500 to-purple-600'
    }
  ]

  return (
    <section id="portfolio" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Portfolio & Case Studies
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Showcase of successful work and projects that demonstrate our expertise and results-driven approach.
          </p>
        </motion.div>

        {/* Video Reel Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-4">Watch Our Success Stories</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              See how we&apos;ve helped businesses transform their potential into measurable success through our strategic approach.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2 mx-auto"
            >
              <Play size={20} />
              <span>Play Portfolio Video</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group bg-white dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700"
            >
              {/* Image Placeholder */}
              <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl opacity-20">📊</div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${study.color}`}>
                    {study.category}
                  </span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 dark:bg-gray-800/90 rounded-full flex items-center justify-center shadow-lg"
                >
                  <ExternalLink size={16} className="text-gray-700 dark:text-gray-300" />
                </motion.button>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {study.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {study.description}
                </p>

                {/* Results */}
                <div className="grid grid-cols-3 gap-4 mb-4">
                  {study.results.map((result, resultIndex) => (
                    <div key={resultIndex} className="text-center">
                      <div className="flex items-center justify-center mb-1">
                        <result.icon className="text-blue-600 dark:text-blue-400" size={16} />
                      </div>
                      <div className="text-lg font-bold text-gray-900 dark:text-white">{result.value}</div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">{result.metric}</div>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {study.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full bg-gradient-to-r ${study.color} text-white py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-300`}
                >
                  View Case Study
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
