'use client'

import { motion } from 'framer-motion'

const Footer = () => {
  const footerLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <footer className="glass border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-3 gap-12 mb-8">
            {/* About */}
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
              <h3 className="text-lg font-bold text-white mb-4">Sakthivel M</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Full Stack Developer & AI Automation Expert. Building innovative solutions
                with modern technologies and best practices.
              </p>
            </motion.div>

            {/* Quick Links */}
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.1 }}>
              <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact */}
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.2 }}>
              <h4 className="text-lg font-bold text-white mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="mailto:msakthi05112003@gmail.com"
                    className="text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    msakthi05112003@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+919566428247"
                    className="text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    +91 9566428247
                  </a>
                </li>
                <li className="text-gray-400">
                  Srivilliputhur, TN, India
                </li>
              </ul>
            </motion.div>
          </div>


        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
