'use client'

import { motion } from 'framer-motion'
import { Calendar, Megaphone, Gift, TrendingUp, ArrowRight, CheckCircle, Star, Users, Target, Zap } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function ServicesPage() {
  const mainServices = [
    {
      icon: Calendar,
      title: 'Events & Experiences',
      description: 'Corporate events, launches, activations that create memorable experiences and drive engagement.',
      features: [
        'Corporate Events & Launches',
        'Brand Activations',
        'Team Building Experiences',
        'Product Launch Events',
        'Conference Management',
        'Virtual & Hybrid Events'
      ],
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20'
    },
    {
      icon: Megaphone,
      title: 'Public Relations',
      description: 'Media outreach, press releases, and influencer engagement to amplify your brand voice.',
      features: [
        'Media Outreach & Press Releases',
        'Influencer Engagement',
        'Crisis Communication',
        'Brand Storytelling',
        'Digital PR Strategy',
        'Reputation Management'
      ],
      color: 'from-purple-500 to-purple-600',
      bgColor: 'from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20'
    },
    {
      icon: Gift,
      title: 'Corporate Gifting',
      description: 'Premium hampers, festive gifts, and custom branding solutions for meaningful connections.',
      features: [
        'Premium Hampers & Gifts',
        'Festive Gift Collections',
        'Custom Branding Solutions',
        'Luxury & Eco-friendly Options',
        'Bulk Corporate Orders',
        'AI-Powered Gift Selection'
      ],
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20'
    },
    {
      icon: TrendingUp,
      title: 'Business Consulting',
      description: 'Strategic advisory on branding, communications, and ROI optimization for sustainable growth.',
      features: [
        'Brand Strategy & Positioning',
        'Communication Strategy',
        'ROI Optimization',
        'Market Analysis & Insights',
        'Digital Transformation',
        'Performance Analytics'
      ],
      color: 'from-orange-500 to-orange-600',
      bgColor: 'from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20'
    }
  ]

  const specializedServices = [
    {
      title: 'PitchLab',
      description: 'Craft compelling investor pitches, refine your narrative, and develop financial models that attract funding.',
      icon: Star,
      features: ['Investor deck development', 'Financial modeling workshops', 'Investor matching services'],
      color: 'from-blue-500 to-indigo-600'
    },
    {
      title: 'Growth Accelerator',
      description: 'Systematic framework to identify and execute on your highest leverage growth opportunities.',
      icon: Zap,
      features: ['GTM strategy development', 'Growth hacking techniques', 'Performance analytics setup'],
      color: 'from-green-500 to-emerald-600'
    },
    {
      title: 'Team Architecture',
      description: 'Design your org structure, define roles, and implement processes to support scaling.',
      icon: Users,
      features: ['Org structure design', 'Hiring playbooks', 'Culture codification'],
      color: 'from-purple-500 to-pink-600'
    }
  ]

  const processSteps = [
    { step: '01', title: 'Discovery', description: 'Understanding your business needs and objectives' },
    { step: '02', title: 'Strategy', description: 'Developing tailored solutions and action plans' },
    { step: '03', title: 'Implementation', description: 'Executing strategies with precision and agility' },
    { step: '04', title: 'Optimization', description: 'Continuous improvement and performance tracking' }
  ]

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-16 pb-12 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Our Services
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-6">
              Comprehensive solutions for businesses at every stage of growth
            </p>
            <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400">
              From strategic consulting to event management, we provide end-to-end services that drive measurable results and sustainable growth.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mainServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 shadow-lg`}>
                    <service.icon className="text-white" size={32} />
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <li
                        key={feature}
                        className="flex items-center space-x-3"
                      >
                        <div className={`w-2 h-2 bg-gradient-to-r ${service.color} rounded-full`}></div>
                        <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      const serviceSlug = service.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
                      window.location.href = `/services/${serviceSlug}`
                    }}
                    className={`w-full bg-gradient-to-r ${service.color} text-white py-3 px-6 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:shadow-lg transition-all duration-300`}
                  >
                    <span>Learn More</span>
                    <ArrowRight size={20} />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialized Services */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Specialized Solutions
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Advanced tools and frameworks for specific business needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {specializedServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${service.color} rounded-lg flex items-center justify-center`}>
                    <service.icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{service.title}</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {service.description}
                </p>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex}>• {feature}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Our Process
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              How we deliver exceptional results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">{step.step}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Let's discuss how our services can help your business achieve its goals and drive sustainable growth.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                window.location.href = '/contact'
              }}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Schedule a Consultation
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
