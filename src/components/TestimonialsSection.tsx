'use client'

import { motion } from 'framer-motion'
import { Star, Quote, TrendingUp, Users, Award, DollarSign } from 'lucide-react'

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Arjun Patel',
      role: 'Founder, GreenTech Innovations',
      company: 'GreenTech Innovations',
      content: 'HYRIS transformed our pitch from confusing to compelling. Their insights helped us secure $8M in Series A funding in just 3 months.',
      avatar: 'AP',
      rating: 5,
      color: 'from-green-500 to-green-600'
    },
    {
      name: 'Priya Kumar',
      role: 'Director, Future Retail',
      company: 'Future Retail',
      content: 'The corporate innovation framework HYRIS designed helped us launch two successful new product lines within a year.',
      avatar: 'PK',
      rating: 5,
      color: 'from-blue-500 to-blue-600'
    },
    {
      name: 'Rajesh Mehta',
      role: 'CEO, TechHorizon',
      company: 'TechHorizon',
      content: 'Their growth hacking techniques doubled our lead conversion rate while reducing CAC by 40%. Exceptional value creation.',
      avatar: 'RM',
      rating: 5,
      color: 'from-purple-500 to-purple-600'
    }
  ]

  const stats = [
    {
      number: '200+',
      label: 'Projects Completed',
      icon: Award,
      color: 'from-blue-500 to-blue-600'
    },
    {
      number: '5x',
      label: 'Average Growth Rate',
      icon: TrendingUp,
      color: 'from-green-500 to-green-600'
    },
    {
      number: '98%',
      label: 'Client Retention',
      icon: Users,
      color: 'from-purple-500 to-purple-600'
    },
    {
      number: '$2B+',
      label: 'Value Created',
      icon: DollarSign,
      color: 'from-orange-500 to-orange-600'
    }
  ]

  const clientLogos = [
    'GreenTech Innovations',
    'Future Retail',
    'TechHorizon',
    'InnovateCorp',
    'ScaleUp Solutions',
    'Growth Partners'
  ]

  return (
    <section id="clients" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            By the Numbers
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-12">
            Proven Business Impact
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg`}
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
        </motion.div>

        {/* Testimonials Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Client Voices
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            What Our Clients Say
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote size={40} className="text-gray-400" />
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed italic">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center space-x-4">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className={`w-12 h-12 bg-gradient-to-br ${testimonial.color} rounded-full flex items-center justify-center text-white font-semibold shadow-lg`}
                >
                  {testimonial.avatar}
                </motion.div>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Client Logos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Trusted by Leading Companies
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {clientLogos.map((logo, index) => (
              <motion.div
                key={logo}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 text-center hover:shadow-lg transition-all duration-300"
              >
                <div className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  {logo}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  )
}
