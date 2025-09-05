'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Gift, X, Sparkles, DollarSign, Calendar, Users } from 'lucide-react'
import { useState } from 'react'

interface GiftSelectorProps {
  isOpen: boolean
  onClose: () => void
}

export default function AIGiftSelector({ isOpen, onClose }: GiftSelectorProps) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    budget: '',
    occasion: '',
    recipient: '',
    preferences: ''
  })

  const occasions = [
    'Corporate Anniversary',
    'Festival/Diwali',
    'New Year',
    'Employee Recognition',
    'Client Appreciation',
    'Product Launch',
    'Partnership Celebration',
    'Other'
  ]

  const recipients = [
    'C-Level Executives',
    'Senior Management',
    'Employees',
    'Clients',
    'Partners',
    'Investors',
    'Media',
    'General Audience'
  ]

  const budgetRanges = [
    { range: '₹1,000 - ₹5,000', value: '1-5k' },
    { range: '₹5,000 - ₹10,000', value: '5-10k' },
    { range: '₹10,000 - ₹25,000', value: '10-25k' },
    { range: '₹25,000 - ₹50,000', value: '25-50k' },
    { range: '₹50,000+', value: '50k+' }
  ]

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleNext = () => {
    if (step < 4) setStep(step + 1)
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }

  const generateRecommendations = () => {
    // Simulate AI recommendations based on form data
    const allGifts = [
      {
        name: 'Premium Corporate Hamper',
        price: '₹8,500',
        description: 'Luxury gift basket with premium teas, chocolates, and corporate accessories',
        image: '🎁',
        match: '95%',
        category: 'Luxury',
        tags: ['Premium', 'Corporate', 'Luxury']
      },
      {
        name: 'Eco-Friendly Gift Set',
        price: '₹6,200',
        description: 'Sustainable gifts including bamboo products and organic items',
        image: '🌱',
        match: '88%',
        category: 'Eco-Friendly',
        tags: ['Sustainable', 'Green', 'Organic']
      },
      {
        name: 'Tech Accessories Bundle',
        price: '₹12,000',
        description: 'High-quality tech accessories and gadgets for modern professionals',
        image: '💻',
        match: '92%',
        category: 'Technology',
        tags: ['Tech', 'Modern', 'Professional']
      },
      {
        name: 'Festive Celebration Box',
        price: '₹7,500',
        description: 'Complete festive gift set with traditional and modern elements',
        image: '🎉',
        match: '90%',
        category: 'Festive',
        tags: ['Festival', 'Traditional', 'Celebration']
      },
      {
        name: 'Wellness & Spa Kit',
        price: '₹5,800',
        description: 'Premium wellness products for relaxation and self-care',
        image: '🧘',
        match: '85%',
        category: 'Wellness',
        tags: ['Wellness', 'Spa', 'Relaxation']
      },
      {
        name: 'Gourmet Food Hamper',
        price: '₹9,200',
        description: 'Curated selection of gourmet foods and beverages',
        image: '🍷',
        match: '87%',
        category: 'Gourmet',
        tags: ['Food', 'Gourmet', 'Beverages']
      },
      {
        name: 'Artisan Craft Collection',
        price: '₹6,800',
        description: 'Handcrafted items from local artisans and craftsmen',
        image: '🎨',
        match: '83%',
        category: 'Artisan',
        tags: ['Handmade', 'Artisan', 'Unique']
      },
      {
        name: 'Executive Gift Set',
        price: '₹15,000',
        description: 'Premium executive gifts including leather goods and accessories',
        image: '💼',
        match: '96%',
        category: 'Executive',
        tags: ['Executive', 'Premium', 'Leather']
      }
    ]

    // Filter and sort based on form data
    let filteredGifts = allGifts

    // Filter by budget
    if (formData.budget) {
      filteredGifts = filteredGifts.filter(gift => {
        const price = parseInt(gift.price.replace(/[₹,]/g, ''))
        switch (formData.budget) {
          case '1-5k': return price >= 1000 && price <= 5000
          case '5-10k': return price >= 5000 && price <= 10000
          case '10-25k': return price >= 10000 && price <= 25000
          case '25-50k': return price >= 25000 && price <= 50000
          case '50k+': return price >= 50000
          default: return true
        }
      })
    }

    // Filter by occasion
    if (formData.occasion) {
      filteredGifts = filteredGifts.filter(gift => {
        switch (formData.occasion) {
          case 'Festival/Diwali': return gift.category === 'Festive' || gift.tags.includes('Festival')
          case 'Corporate Anniversary': return gift.category === 'Executive' || gift.category === 'Luxury'
          case 'Employee Recognition': return gift.category === 'Wellness' || gift.category === 'Gourmet'
          case 'Client Appreciation': return gift.category === 'Luxury' || gift.category === 'Executive'
          case 'Product Launch': return gift.category === 'Technology' || gift.category === 'Artisan'
          case 'Partnership Celebration': return gift.category === 'Gourmet' || gift.category === 'Luxury'
          default: return true
        }
      })
    }

    // Filter by recipient
    if (formData.recipient) {
      filteredGifts = filteredGifts.filter(gift => {
        switch (formData.recipient) {
          case 'C-Level Executives': return gift.category === 'Executive' || gift.category === 'Luxury'
          case 'Senior Management': return gift.category === 'Executive' || gift.category === 'Technology'
          case 'Employees': return gift.category === 'Wellness' || gift.category === 'Gourmet'
          case 'Clients': return gift.category === 'Luxury' || gift.category === 'Artisan'
          case 'Partners': return gift.category === 'Gourmet' || gift.category === 'Executive'
          case 'Investors': return gift.category === 'Executive' || gift.category === 'Luxury'
          case 'Media': return gift.category === 'Artisan' || gift.category === 'Eco-Friendly'
          default: return true
        }
      })
    }

    // Sort by match percentage and return top 3
    return filteredGifts
      .sort((a, b) => parseInt(b.match) - parseInt(a.match))
      .slice(0, 3)
  }

  const recommendations = generateRecommendations()

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <Sparkles size={24} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">AI Gift Selector</h2>
                    <p className="text-purple-100">Find the perfect corporate gift with AI-powered recommendations</p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <X size={20} />
                </motion.button>
              </div>
              
              {/* Progress Bar */}
              <div className="mt-4">
                <div className="flex space-x-2">
                  {[1, 2, 3, 4].map((stepNumber) => (
                    <div
                      key={stepNumber}
                      className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                        stepNumber <= step ? 'bg-white' : 'bg-white/30'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-purple-100 text-sm mt-2">Step {step} of 4</p>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div className="text-center">
                    <DollarSign className="w-16 h-16 text-purple-600 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      What&apos;s your budget range?
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Select the budget range for your corporate gifts
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-3">
                    {budgetRanges.map((budget) => (
                      <motion.button
                        key={budget.value}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleInputChange('budget', budget.value)}
                        className={`p-4 rounded-lg border-2 transition-all duration-300 text-left ${
                          formData.budget === budget.value
                            ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-purple-300'
                        }`}
                      >
                        <div className="font-semibold text-gray-900 dark:text-white">
                          {budget.range}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div className="text-center">
                    <Calendar className="w-16 h-16 text-pink-600 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      What&apos;s the occasion?
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Choose the occasion for your corporate gifts
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    {occasions.map((occasion) => (
                      <motion.button
                        key={occasion}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleInputChange('occasion', occasion)}
                        className={`p-4 rounded-lg border-2 transition-all duration-300 text-left ${
                          formData.occasion === occasion
                            ? 'border-pink-500 bg-pink-50 dark:bg-pink-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-pink-300'
                        }`}
                      >
                        <div className="font-semibold text-gray-900 dark:text-white text-sm">
                          {occasion}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div className="text-center">
                    <Users className="w-16 h-16 text-purple-600 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      Who are the recipients?
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Select the target audience for your gifts
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    {recipients.map((recipient) => (
                      <motion.button
                        key={recipient}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleInputChange('recipient', recipient)}
                        className={`p-4 rounded-lg border-2 transition-all duration-300 text-left ${
                          formData.recipient === recipient
                            ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-purple-300'
                        }`}
                      >
                        <div className="font-semibold text-gray-900 dark:text-white text-sm">
                          {recipient}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div className="text-center">
                    <Gift className="w-16 h-16 text-pink-600 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      AI Recommendations
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Based on your preferences, here are our top AI-powered recommendations
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    {recommendations.map((gift, index) => (
                      <motion.div
                        key={gift.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="text-2xl">{gift.image}</div>
                            <div>
                              <h4 className="font-semibold text-gray-900 dark:text-white">
                                {gift.name}
                              </h4>
                              <p className="text-sm text-gray-600 dark:text-gray-300">
                                {gift.description}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-gray-900 dark:text-white">
                              {gift.price}
                            </div>
                            <div className="text-sm text-green-600 dark:text-green-400">
                              {gift.match} match
                            </div>
                          </div>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 rounded-lg font-semibold"
                        >
                          Select This Gift
                        </motion.button>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Footer */}
            <div className="bg-gray-50 dark:bg-gray-800 p-6 flex items-center justify-between">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBack}
                disabled={step === 1}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  step === 1
                    ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                Back
              </motion.button>
              
              {step < 4 ? (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleNext}
                  disabled={!formData.budget && step === 1 || !formData.occasion && step === 2 || !formData.recipient && step === 3}
                  className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                    (!formData.budget && step === 1) || (!formData.occasion && step === 2) || (!formData.recipient && step === 3)
                      ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg'
                  }`}
                >
                  Next
                </motion.button>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className="px-6 py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
                >
                  Get Quote
                </motion.button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
