'use client'

import { motion } from 'framer-motion'
import { Play, ExternalLink, Calendar, Users, TrendingUp, Award, Filter } from 'lucide-react'
import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Startups', 'SMEs', 'Enterprises', 'Events', 'PR', 'Gifting']

  const caseStudies = [
    {
      id: 1,
      title: 'GreenTech Innovations',
      category: 'Startups',
      type: 'Growth Strategy',
      description: 'Transformed a clean energy startup from concept to $8M Series A funding in just 3 months.',
      image: '/api/placeholder/600/400',
      results: [
        { metric: 'Funding Raised', value: '$8M', icon: TrendingUp },
        { metric: 'Time to Market', value: '3 Months', icon: Calendar },
        { metric: 'Team Growth', value: '15+ Hires', icon: Users }
      ],
      tags: ['PitchLab', 'Growth Strategy', 'Investor Relations'],
      color: 'from-green-500 to-green-600',
      featured: true
    },
    {
      id: 2,
      title: 'Future Retail',
      category: 'Enterprises',
      type: 'Corporate Innovation',
      description: 'Launched two successful new product lines within a year using our innovation framework.',
      image: '/api/placeholder/600/400',
      results: [
        { metric: 'New Products', value: '2 Lines', icon: Award },
        { metric: 'Revenue Growth', value: '+150%', icon: TrendingUp },
        { metric: 'Market Share', value: '+25%', icon: Users }
      ],
      tags: ['Business Consulting', 'Product Strategy', 'Market Analysis'],
      color: 'from-blue-500 to-blue-600',
      featured: true
    },
    {
      id: 3,
      title: 'TechHorizon',
      category: 'SMEs',
      type: 'Growth Acceleration',
      description: 'Doubled lead conversion rate while reducing CAC by 40% through growth hacking techniques.',
      image: '/api/placeholder/600/400',
      results: [
        { metric: 'Conversion Rate', value: '+100%', icon: TrendingUp },
        { metric: 'CAC Reduction', value: '-40%', icon: TrendingUp },
        { metric: 'ROI Improvement', value: '+300%', icon: Award }
      ],
      tags: ['Growth Hacking', 'Performance Analytics', 'Digital Strategy'],
      color: 'from-purple-500 to-purple-600',
      featured: true
    },
    {
      id: 4,
      title: 'Luxury Events Co.',
      category: 'Events',
      type: 'Event Management',
      description: 'Organized a high-profile product launch event that generated 500+ media mentions.',
      image: '/api/placeholder/600/400',
      results: [
        { metric: 'Media Mentions', value: '500+', icon: Award },
        { metric: 'Event Attendance', value: '2,500+', icon: Users },
        { metric: 'Brand Reach', value: '10M+', icon: TrendingUp }
      ],
      tags: ['Event Management', 'Brand Activation', 'Media Relations'],
      color: 'from-orange-500 to-orange-600',
      featured: false
    },
    {
      id: 5,
      title: 'EcoCorp',
      category: 'PR',
      type: 'Public Relations',
      description: 'Managed crisis communication and reputation recovery for a sustainability-focused company.',
      image: '/api/placeholder/600/400',
      results: [
        { metric: 'Crisis Resolved', value: '48 Hours', icon: Calendar },
        { metric: 'Reputation Score', value: '+85%', icon: TrendingUp },
        { metric: 'Media Coverage', value: 'Positive', icon: Award }
      ],
      tags: ['Crisis Management', 'Reputation Recovery', 'Media Relations'],
      color: 'from-teal-500 to-teal-600',
      featured: false
    },
    {
      id: 6,
      title: 'Corporate Gifts Ltd.',
      category: 'Gifting',
      type: 'Corporate Gifting',
      description: 'Designed and delivered premium corporate gift campaigns for Fortune 500 companies.',
      image: '/api/placeholder/600/400',
      results: [
        { metric: 'Client Satisfaction', value: '98%', icon: Award },
        { metric: 'Orders Delivered', value: '10,000+', icon: Users },
        { metric: 'Repeat Business', value: '95%', icon: TrendingUp }
      ],
      tags: ['Corporate Gifting', 'Brand Customization', 'Bulk Orders'],
      color: 'from-pink-500 to-pink-600',
      featured: false
    }
  ]

  const filteredCaseStudies = selectedCategory === 'All' 
    ? caseStudies 
    : caseStudies.filter(study => study.category === selectedCategory)

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-16 pb-12 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Our Portfolio
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-6">
              Showcase of successful projects and case studies that demonstrate our expertise
            </p>
            <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400">
              From startups to enterprises, we&apos;ve helped businesses across industries achieve remarkable growth and success.
            </p>
          </div>
        </div>
      </section>

      {/* Video Reel Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">Watch Our Success Stories</h2>
            <p className="text-blue-100 mb-4 max-w-2xl mx-auto text-sm sm:text-base">
              See how we&apos;ve helped businesses transform their potential into measurable success through our strategic approach.
            </p>
            <button
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-shadow duration-300 flex items-center space-x-2 mx-auto text-sm sm:text-base"
            >
              <Play size={18} />
              <span>Play Portfolio Video</span>
            </button>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center space-x-2">
              <Filter size={20} className="text-gray-600 dark:text-gray-400" />
              <span className="text-gray-600 dark:text-gray-400 font-medium">Filter by:</span>
            </div>
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCaseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700"
              >
                {/* Featured Badge */}
                {study.featured && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      Featured
                    </span>
                  </div>
                )}

                {/* Image Placeholder */}
                <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-6xl opacity-20">📊</div>
                  </div>
                  <div className="absolute top-4 right-4">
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
                  <div className="mb-2">
                    <span className="text-sm text-blue-600 dark:text-blue-400 font-semibold">{study.type}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {study.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed text-sm">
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
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs font-medium"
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

      {/* Stats Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Portfolio Statistics
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Numbers that speak to our success
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '200+', label: 'Projects Completed', icon: Award },
              { number: '5x', label: 'Average Growth Rate', icon: TrendingUp },
              { number: '98%', label: 'Client Retention', icon: Users },
              { number: '$2B+', label: 'Value Created', icon: TrendingUp }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg"
                >
                  <stat.icon className="text-white" size={32} />
                </motion.div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 dark:text-gray-300 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      <Footer />
    </main>
  )
}
