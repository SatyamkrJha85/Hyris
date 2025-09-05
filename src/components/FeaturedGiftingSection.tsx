'use client'

import { motion } from 'framer-motion'
import { Star, Leaf, Crown, Sparkles } from 'lucide-react'

export default function FeaturedGiftingSection() {
  const giftCategories = [
    {
      title: 'Festive Collections',
      description: 'Premium hampers for festivals and celebrations',
      icon: Sparkles,
      color: 'from-yellow-500 to-orange-500',
      items: [
        { name: 'Diwali Luxury Hamper', price: '₹8,500', image: '🎁' },
        { name: 'New Year Celebration Box', price: '₹6,200', image: '🥂' },
        { name: 'Festival Gift Set', price: '₹4,800', image: '🎊' }
      ]
    },
    {
      title: 'Luxury Hampers',
      description: 'High-end corporate gifts for special occasions',
      icon: Crown,
      color: 'from-purple-500 to-pink-500',
      items: [
        { name: 'Executive Luxury Box', price: '₹15,000', image: '💎' },
        { name: 'Premium Wine Collection', price: '₹12,500', image: '🍷' },
        { name: 'Artisan Craft Hamper', price: '₹9,800', image: '🎨' }
      ]
    },
    {
      title: 'Eco-Friendly Options',
      description: 'Sustainable gifts for environmentally conscious businesses',
      icon: Leaf,
      color: 'from-green-500 to-emerald-500',
      items: [
        { name: 'Organic Wellness Kit', price: '₹5,500', image: '🌱' },
        { name: 'Bamboo Gift Collection', price: '₹4,200', image: '🎋' },
        { name: 'Sustainable Office Set', price: '₹6,800', image: '♻️' }
      ]
    }
  ]

  return (
    <section id="featured-gifting" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Featured Gifting
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Highlight festive, luxury, and eco-friendly hampers that make lasting impressions
          </p>
        </motion.div>

        {/* Gift Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {giftCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
            >
              {/* Category Header */}
              <div className="flex items-center space-x-3 mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center shadow-lg`}>
                  <category.icon className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{category.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{category.description}</p>
                </div>
              </div>

              {/* Category Items */}
              <div className="space-y-3">
                {category.items.map((item, itemIndex) => (
                  <motion.div
                    key={itemIndex}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{item.image}</span>
                      <span className="font-medium text-gray-900 dark:text-white">{item.name}</span>
                    </div>
                    <span className="font-semibold text-gray-900 dark:text-white">{item.price}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
