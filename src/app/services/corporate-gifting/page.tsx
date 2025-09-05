'use client'

import { motion } from 'framer-motion'
import { Gift, ArrowRight, CheckCircle, Star, Users, Target, Zap, Award, Globe, Heart } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function CorporateGiftingPage() {
  const features = [
    {
      icon: Heart,
      title: 'Bespoke Gift Curation',
      description: 'Custom-designed gift experiences tailored to your brand values and recipient preferences.',
      benefits: ['Personalized selection', 'Brand alignment', 'Unique experiences']
    },
    {
      icon: Star,
      title: 'Luxury Corporate Collections',
      description: 'Premium gift collections that reflect your brand&apos;s sophistication and attention to detail.',
      benefits: ['Premium quality', 'Brand prestige', 'Memorable impact']
    },
    {
      icon: Globe,
      title: 'Sustainable Gift Solutions',
      description: 'Eco-friendly and sustainable gift options that align with modern corporate values.',
      benefits: ['Environmental responsibility', 'Modern appeal', 'Ethical choices']
    },
    {
      icon: Zap,
      title: 'AI-Powered Gift Matching',
      description: 'Advanced AI technology to match the perfect gift with each recipient&apos;s preferences.',
      benefits: ['Smart matching', 'Personalization', 'Higher satisfaction']
    },
    {
      icon: Users,
      title: 'Global Delivery Networks',
      description: 'Worldwide delivery capabilities to reach your clients and partners anywhere in the world.',
      benefits: ['Global reach', 'Reliable delivery', 'International presence']
    },
    {
      icon: Target,
      title: 'Brand Integration Services',
      description: 'Seamless integration of your brand elements into gift packaging and presentation.',
      benefits: ['Brand consistency', 'Professional presentation', 'Brand reinforcement']
    }
  ]

  const processSteps = [
    {
      step: '01',
      title: 'Consultation & Planning',
      description: 'We understand your gifting objectives, budget, and recipient preferences to create the perfect strategy.',
      icon: Target
    },
    {
      step: '02',
      title: 'Gift Selection & Curation',
      description: 'Our experts curate the perfect gifts based on your requirements and recipient profiles.',
      icon: Gift
    },
    {
      step: '03',
      title: 'Brand Integration',
      description: 'Customize packaging, messaging, and presentation to align with your brand identity.',
      icon: Star
    },
    {
      step: '04',
      title: 'Delivery & Follow-up',
      description: 'Coordinate seamless delivery and follow up to ensure recipient satisfaction and measure impact.',
      icon: Award
    }
  ]

  const caseStudies = [
    {
      title: 'Fortune 500 Client Gifting',
      result: '98% recipient satisfaction',
      description: 'Designed and delivered luxury gift experiences for 5,000+ clients across 20 countries.',
      metrics: ['5,000+ recipients', '20 countries', '98% satisfaction']
    },
    {
      title: 'Holiday Corporate Campaign',
      result: '300% increase in client retention',
      description: 'Created a memorable holiday gifting campaign that strengthened client relationships.',
      metrics: ['300% retention boost', 'Holiday campaign', 'Client loyalty']
    },
    {
      title: 'Product Launch Gifting',
      result: '500% social media engagement',
      description: 'Designed exclusive launch gifts that generated massive social media buzz and brand awareness.',
      metrics: ['500% engagement', 'Social buzz', 'Brand awareness']
    }
  ]

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-16 pb-12 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Gift className="text-white" size={40} />
              </div>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6"
            >
              Corporate Gifting
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 mb-6"
            >
              We design and deliver premium corporate gift experiences that strengthen relationships and reinforce brand loyalty.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const contactSection = document.getElementById('contact')
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
                className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Get Started</span>
                <ArrowRight size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const phoneNumber = '918252786821'
                  const message = 'Hi! I&apos;m interested in your Corporate Gifting services. Can you provide more details?'
                  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
                  window.open(whatsappUrl, '_blank')
                }}
                className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-8 py-4 rounded-lg font-semibold text-lg border-2 border-gray-200 dark:border-gray-700 hover:border-green-500 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Schedule Consultation</span>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Our Gifting Solutions
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Comprehensive corporate gifting services designed to strengthen relationships and reinforce brand loyalty.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                  <feature.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {feature.description}
                </p>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-center space-x-3">
                      <CheckCircle className="text-green-500" size={16} />
                      <span className="text-gray-700 dark:text-gray-300 text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              A systematic approach to creating memorable gift experiences that strengthen relationships.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <step.icon className="text-white" size={32} />
                </div>
                <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Real results from our corporate gifting campaigns that strengthened relationships and built brand loyalty.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
              >
                <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-4">
                  {study.result}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {study.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {study.description}
                </p>
                <div className="space-y-2">
                  {study.metrics.map((metric, metricIndex) => (
                    <div key={metricIndex} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-700 dark:text-gray-300 text-sm font-medium">{metric}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-gradient-to-r from-green-600 to-emerald-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Strengthen Your Relationships?
            </h2>
            <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
              Let&apos;s discuss how we can help you create memorable gift experiences that build lasting relationships.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const phoneNumber = '918252786821'
                  const message = 'Hi! I&apos;m interested in your Corporate Gifting services. Can you provide more details and pricing?'
                  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
                  window.open(whatsappUrl, '_blank')
                }}
                className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Get Started Today</span>
                <ArrowRight size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  window.location.href = '/contact'
                }}
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-green-600 transition-all duration-300"
              >
                Contact Us
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
