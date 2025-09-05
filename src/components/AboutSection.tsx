'use client'

import { motion } from 'framer-motion'
import { Target, Eye, Heart, Users, Lightbulb, Zap } from 'lucide-react'

export default function AboutSection() {
  const values = [
    {
      icon: Target,
      title: 'Mission',
      description: 'We architect business transformation through strategic excellence, delivering measurable outcomes that redefine industry standards and create lasting competitive advantages.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Eye,
      title: 'Vision',
      description: 'To become the world\'s most trusted strategic partner, recognized for transforming ambitious visions into market-leading realities across every industry vertical.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Heart,
      title: 'Values',
      description: 'Excellence, integrity, and innovation form our foundation. We champion transparency, deliver exceptional value, and build partnerships that transcend traditional consulting relationships.',
      color: 'from-green-500 to-green-600'
    }
  ]

  const approachSteps = [
    {
      number: '01',
      title: 'Understand Deeply',
      description: 'We begin by immersing ourselves in your business—understanding not just what you do, but why you do it, and what makes you unique.',
      icon: Users,
      color: 'from-blue-500 to-blue-600'
    },
    {
      number: '02',
      title: 'Challenge Assumptions',
      description: 'Our team brings fresh perspectives to question the status quo and uncover hidden opportunities others might miss.',
      icon: Lightbulb,
      color: 'from-purple-500 to-purple-600'
    },
    {
      number: '03',
      title: 'Design Solutions',
      description: 'We co-create practical, tailored strategies that balance ambition with operational reality.',
      icon: Target,
      color: 'from-green-500 to-green-600'
    },
    {
      number: '04',
      title: 'Implement with Agility',
      description: 'We work alongside your team to execute, adapting as we learn what works best in your context.',
      icon: Zap,
      color: 'from-orange-500 to-orange-600'
    },
    {
      number: '05',
      title: 'Measure & Refine',
      description: 'We establish clear metrics to track progress and continuously refine our approach based on data.',
      icon: Target,
      color: 'from-pink-500 to-pink-600'
    },
    {
      number: '06',
      title: 'Sustain Results',
      description: 'We build capabilities within your organization to ensure lasting impact beyond our engagement.',
      icon: Heart,
      color: 'from-indigo-500 to-indigo-600'
    }
  ]

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* About Us Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About HYRIS
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
            We are a team of strategic thinkers, creative problem-solvers, and growth catalysts who believe that every business has untapped potential waiting to be unlocked.
          </p>
        </motion.div>

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                      {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 text-center"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-xl flex items-center justify-center mx-auto mb-6 shadow-lg`}
              >
                <value.icon className="text-white" size={32} />
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {value.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Our Approach Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Our Approach
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            How We Create Impact
          </p>
          <p className="text-lg text-gray-500 dark:text-gray-400 mt-4 max-w-4xl mx-auto">
            A unique blend of strategic rigor, creative thinking, and practical execution.
          </p>
        </motion.div>

        {/* Approach Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {approachSteps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700 overflow-hidden"
            >
              {/* Background Gradient on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
              
              <div className="relative z-10">
                {/* Step Number */}
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-12 h-12 bg-gradient-to-br ${step.color} rounded-lg flex items-center justify-center shadow-lg`}>
                    <span className="text-white font-bold text-lg">{step.number}</span>
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`w-10 h-10 bg-gradient-to-br ${step.color} rounded-lg flex items-center justify-center opacity-20 group-hover:opacity-100 transition-opacity duration-300`}
                  >
                    <step.icon className="text-white" size={20} />
                  </motion.div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Us */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-20 text-center"
        >
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Why Choose HYRIS?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Proven Track Record', desc: '200+ successful projects' },
              { title: 'Industry Expertise', desc: 'Deep domain knowledge' },
              { title: 'Custom Solutions', desc: 'Tailored to your needs' },
              { title: 'Ongoing Support', desc: 'Long-term partnerships' }
            ].map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ scale: 1.05 }}
                className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
              >
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">{item.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
