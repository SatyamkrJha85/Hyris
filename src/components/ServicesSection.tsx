'use client'

import { motion } from 'framer-motion'
import { Calendar, Megaphone, Gift, TrendingUp, ArrowRight, Star } from 'lucide-react'

export default function ServicesSection() {
  const services = [
    {
      icon: Calendar,
      title: 'Events & Experiences',
      description: 'We orchestrate unforgettable corporate experiences that amplify your brand presence and drive meaningful engagement with your audience.',
      features: [
        'Strategic Event Architecture',
        'Brand Activation Campaigns',
        'Executive Team Experiences',
        'Product Launch Orchestration',
        'Virtual & Hybrid Solutions',
        'ROI-Driven Event Analytics'
      ],
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20'
    },
    {
      icon: Megaphone,
      title: 'Public Relations',
      description: 'We craft compelling narratives and execute strategic media campaigns that position your brand as an industry thought leader.',
      features: [
        'Strategic Media Relations',
        'Thought Leadership Development',
        'Crisis Management & Recovery',
        'Influencer Partnership Programs',
        'Digital PR & Content Strategy',
        'Reputation Monitoring & Analysis'
      ],
      color: 'from-purple-500 to-purple-600',
      bgColor: 'from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20'
    },
    {
      icon: Gift,
      title: 'Corporate Gifting',
      description: 'We design and deliver premium corporate gift experiences that strengthen relationships and reinforce brand loyalty.',
      features: [
        'Bespoke Gift Curation',
        'Luxury Corporate Collections',
        'Sustainable Gift Solutions',
        'AI-Powered Gift Matching',
        'Global Delivery Networks',
        'Brand Integration Services'
      ],
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20'
    },
    {
      icon: TrendingUp,
      title: 'Business Consulting',
      description: 'We provide strategic guidance and operational excellence frameworks that drive sustainable growth and market dominance.',
      features: [
        'Strategic Business Architecture',
        'Market Entry & Expansion',
        'Operational Excellence',
        'Digital Transformation',
        'Performance Optimization',
        'Competitive Intelligence'
      ],
      color: 'from-orange-500 to-orange-600',
      bgColor: 'from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20'
    }
  ]

  const serviceStages = [
    {
      stage: 'Startups',
      range: 'Idea → Growth',
      description: 'From concept to market validation and initial growth',
      icon: '🚀'
    },
    {
      stage: 'SMEs',
      range: 'Growth → Scale',
      description: 'Scaling operations and expanding market presence',
      icon: '📈'
    },
    {
      stage: 'Enterprises',
      range: 'Strategy → Execution',
      description: 'Optimizing existing operations and strategic initiatives',
      icon: '🏢'
    }
  ]

  return (
    <section id="services" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Tailored Solutions for Every Stage
          </p>
          <p className="text-lg text-gray-500 dark:text-gray-400 mt-4 max-w-4xl mx-auto">
            We provide specialized consulting services that adapt to your unique business needs and growth stage.
          </p>
        </motion.div>

        {/* Service Stages */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          {serviceStages.map((stage, index) => (
            <motion.div
              key={stage.stage}
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-xl p-6 text-center border border-gray-200 dark:border-gray-600"
            >
              <div className="text-4xl mb-4">{stage.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {stage.stage}
              </h3>
              <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">
                {stage.range}
              </p>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                {stage.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -2 }}
              className="group relative bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 overflow-hidden"
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              
              <div className="relative z-10">
                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-12 h-12 bg-gradient-to-br ${service.color} rounded-lg flex items-center justify-center mb-4 shadow-lg`}
                >
                  <service.icon className="text-white" size={24} />
                </motion.div>

                {/* Content */}
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                  {service.description}
                </p>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    const serviceSlug = service.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
                    window.location.href = `/services/${serviceSlug}`
                  }}
                  className={`w-full bg-gradient-to-r ${service.color} text-white py-2 px-4 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:shadow-lg transition-all duration-300 text-sm`}
                >
                  <span>Learn More</span>
                  <ArrowRight size={16} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Specialized Services */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Specialized Solutions
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Advanced tools and frameworks for specific business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* PitchLab */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-700"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                  <Star className="text-white" size={24} />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white">PitchLab</h4>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Craft compelling investor pitches, refine your narrative, and develop financial models that attract funding.
              </p>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <li>• Investor deck development</li>
                <li>• Financial modeling workshops</li>
                <li>• Investor matching services</li>
              </ul>
            </motion.div>

            {/* Growth Accelerator */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-6 border border-green-200 dark:border-green-700"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                  <TrendingUp className="text-white" size={24} />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white">Growth Accelerator</h4>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Systematic framework to identify and execute on your highest leverage growth opportunities.
              </p>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <li>• GTM strategy development</li>
                <li>• Growth hacking techniques</li>
                <li>• Performance analytics setup</li>
              </ul>
            </motion.div>

            {/* Team Architecture */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-700"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
                  <Calendar className="text-white" size={24} />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white">Team Architecture</h4>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Design your org structure, define roles, and implement processes to support scaling.
              </p>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <li>• Org structure design</li>
                <li>• Hiring playbooks</li>
                <li>• Culture codification</li>
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
