'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'

const Contact = () => {
  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'msakthi05112003@gmail.com',
      href: 'mailto:msakthi05112003@gmail.com',
      color: 'from-pink-500 to-red-500',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 9566428247',
      href: 'tel:+919566428247',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Srivilliputhur, TN, India',
      href: '#',
      color: 'from-purple-500 to-pink-500',
    },
  ]

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Get In Touch"
          subtitle="Let's connect and create something amazing together"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-3 gap-6 mt-12 mb-12"
        >
          {contactMethods.map((method, index) => {
            const Icon = method.icon
            return (
              <motion.a
                key={index}
                href={method.href}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass p-6 rounded-2xl text-center group hover:bg-white/10"
              >
                <motion.div
                  className={`w-12 h-12 rounded-lg bg-gradient-to-r ${method.color} flex items-center justify-center mx-auto mb-4 group-hover:shadow-glow`}
                  whileHover={{ rotate: 10 }}
                >
                  <Icon className="w-6 h-6 text-white" />
                </motion.div>
                <p className="text-gray-400 text-sm mb-1">{method.label}</p>
                <p className="text-white font-semibold">{method.value}</p>
              </motion.a>
            )
          })}
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="flex justify-center gap-6 mt-12"
        >
          {socialLinks.map((social, index) => {
            const Icon = social.icon
            return (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 10 }}
                className="p-4 glass rounded-full hover:bg-white/10"
              >
                <Icon className="w-6 h-6 text-blue-400 hover:text-blue-300" />
              </motion.a>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
