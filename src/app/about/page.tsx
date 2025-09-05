'use client'

import { motion } from 'framer-motion'
import { Target, Eye, Heart, Users, Award, TrendingUp, Star, Lightbulb } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Mission',
      description: 'To empower businesses with strategic insights and innovative solutions that drive sustainable growth and create lasting impact.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Eye,
      title: 'Vision',
      description: 'To be the leading strategic partner for businesses seeking to transform their potential into measurable success.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Heart,
      title: 'Values',
      description: 'Integrity, innovation, and impact guide everything we do. We believe in building lasting partnerships based on trust and results.',
      color: 'from-green-500 to-green-600'
    }
  ]

  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      image: '👩‍💼',
      description: '15+ years in strategic consulting with Fortune 500 companies',
      expertise: ['Strategy', 'Leadership', 'Growth']
    },
    {
      name: 'Michael Chen',
      role: 'Head of Operations',
      image: '👨‍💻',
      description: 'Expert in digital transformation and operational excellence',
      expertise: ['Operations', 'Technology', 'Process']
    },
    {
      name: 'Emily Rodriguez',
      role: 'Creative Director',
      image: '👩‍🎨',
      description: 'Award-winning creative strategist and brand specialist',
      expertise: ['Branding', 'Design', 'Marketing']
    },
    {
      name: 'David Park',
      role: 'Growth Strategist',
      image: '👨‍📊',
      description: 'Specialist in growth hacking and performance optimization',
      expertise: ['Growth', 'Analytics', 'ROI']
    }
  ]

  const achievements = [
    { number: '200+', label: 'Projects Completed', icon: Award },
    { number: '5x', label: 'Average Growth Rate', icon: TrendingUp },
    { number: '98%', label: 'Client Retention', icon: Users },
    { number: '$2B+', label: 'Value Created', icon: Star }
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
      icon: TrendingUp,
      color: 'from-orange-500 to-orange-600'
    }
  ]

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-16 pb-12 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              About HYRIS
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-6">
              Strategic growth partners helping businesses from idea to scale and beyond
            </p>
            <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400">
              We are a team of strategic thinkers, creative problem-solvers, and growth catalysts who believe that every business has untapped potential waiting to be unlocked.
            </p>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center border border-gray-200 dark:border-gray-700"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${value.color} rounded-lg flex items-center justify-center mx-auto mb-4`}>
                  <value.icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Our Story
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed text-sm sm:text-base">
                Founded in 2018, HYRIS emerged from a simple belief: every business has untapped potential waiting to be unlocked. What started as a small team of strategic consultants has grown into a comprehensive growth partner for businesses across industries.
              </p>
              <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed text-sm sm:text-base">
                Our journey began when our founders, frustrated with traditional consulting approaches that focused on theory over practice, decided to create a different kind of consultancy—one that combines strategic rigor with practical execution.
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
                Today, we&apos;re proud to have helped over 200 businesses transform their potential into measurable success, creating over $2 billion in value for our clients.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="text-center">
                <div className="text-4xl mb-3">🚀</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  From Startup to Scale
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  We understand the challenges of growing a business because we&apos;ve been there. Our experience spans from helping startups secure their first funding to guiding enterprises through digital transformation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              The strategic minds behind your success
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 text-center border border-gray-200 dark:border-gray-700"
              >
                <div className="text-4xl mb-4">{member.image}</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {member.name}
                </h3>
                <p className="text-blue-600 dark:text-blue-400 font-semibold mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                  {member.description}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {member.expertise.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 rounded text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Our Achievements
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Proven results that speak for themselves
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.label}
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
                  <achievement.icon className="text-white" size={32} />
                </motion.div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {achievement.number}
                </div>
                <div className="text-gray-600 dark:text-gray-300 font-medium">
                  {achievement.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Our Approach
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              How we create lasting impact
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {approachSteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700 overflow-hidden"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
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

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                    {step.description}
                  </p>
                </div>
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
              Ready to Work With Us?
            </h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Let&apos;s discuss how we can help your business unlock its full potential and achieve sustainable growth.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Get in Touch
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
