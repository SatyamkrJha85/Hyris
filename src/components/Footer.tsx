'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Users, TrendingUp, Award } from 'lucide-react'
import Logo from './Logo'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    services: [
      { name: 'Events & Experiences', href: '/services' },
      { name: 'Public Relations', href: '/services' }, 
      { name: 'Corporate Gifting', href: '/services' },
      { name: 'Business Consulting', href: '/services' }
    ],
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Portfolio', href: '/portfolio' },
      { name: 'Our Process', href: '/about' },
      { name: 'Contact', href: '/contact' }
    ],
    connect: [
      { name: 'LinkedIn', href: '#' },
      { name: 'Twitter', href: '#' },
      { name: 'Instagram', href: '#' }
    ]
  }

  const quickStats = [
    { icon: Users, value: '200+', label: 'Projects' },
    { icon: TrendingUp, value: '5x', label: 'Growth' },
    { icon: Award, value: '98%', label: 'Success' }
  ]

  return (
    <footer className="bg-gray-900 text-white">
      {/* Quick Stats Bar */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-3 gap-4">
            {quickStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="flex items-center justify-center mb-1">
                  <stat.icon className="text-blue-400" size={16} />
                </div>
                <div className="text-lg font-bold text-white">{stat.value}</div>
                <div className="text-xs text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="mb-3">
              <Logo size="sm" showText={true} className="text-white" />
            </div>
            <p className="text-gray-400 mb-4 leading-relaxed text-sm">
              Strategic growth partners helping businesses from idea to scale and beyond.
            </p>
            <div className="flex space-x-2">
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                href="https://linkedin.com/company/hyris"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-lg hover:bg-blue-600 transition-colors"
              >
                <Linkedin size={16} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                href="https://twitter.com/hyris"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-lg hover:bg-blue-600 transition-colors"
              >
                <Twitter size={16} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                href="https://instagram.com/hyris"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-lg hover:bg-blue-600 transition-colors"
              >
                <Instagram size={16} />
              </motion.a>
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-sm font-semibold mb-3">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
                <motion.li
                  key={link.name}
                  whileHover={{ x: 5 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-sm font-semibold mb-3">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <motion.li
                  key={link.name}
                  whileHover={{ x: 5 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-sm font-semibold mb-3">Connect</h3>
            <ul className="space-y-2">
              {footerLinks.connect.map((link, index) => (
                <motion.li
                  key={link.name}
                  whileHover={{ x: 5 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-6 pt-4 border-t border-gray-800"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="flex items-center space-x-2">
              <MapPin className="text-blue-400" size={14} />
              <span className="text-gray-400 text-xs">Mumbai, India</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="text-blue-400" size={14} />
              <span className="text-gray-400 text-xs">hello@hyris.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="text-blue-400" size={14} />
              <span className="text-gray-400 text-xs">+91 82527 86821</span>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-4 pt-4 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between"
        >
                      <div className="flex flex-wrap items-center space-x-4 mb-2 md:mb-0">
              <a href="/privacy-policy" className="text-gray-400 hover:text-white transition-colors text-xs">
                Privacy Policy
              </a>
              <a href="/terms-of-service" className="text-gray-400 hover:text-white transition-colors text-xs">
                Terms of Service
              </a>
            </div>
          <p className="text-gray-400 text-xs">
            © {currentYear} HYRIS. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}