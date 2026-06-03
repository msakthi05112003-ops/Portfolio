'use client'

import { motion } from 'framer-motion'
import { MapPin, Mail, Phone, Eye, Code2 } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="About Me"
          subtitle="Get to know more about my journey and expertise"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 gap-10 mt-12 items-start"
        >
          {/* Left Column — Profile text + Stats */}
          <motion.div variants={itemVariants} className="flex flex-col gap-6">
            {/* Developer Profile */}
            <div className="glass p-8 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <Code2 className="w-6 h-6 text-blue-400" />
                <h3 className="text-2xl font-bold text-white">Developer Profile</h3>
              </div>
              <p className="text-gray-300 leading-relaxed mb-5">
                I'm an MCA student at Ayya Nadar Janaki Ammal College, specializing in Full Stack
                Development and AI Automation. With a solid foundation in computer science and hands-on
                experience building enterprise solutions, I bridge the gap between innovative ideas and
                scalable applications.
              </p>
              <p className="text-gray-300 leading-relaxed">
                My passion lies in creating intuitive user experiences combined with robust backend
                architectures. I'm particularly interested in AI automation, API integrations, and
                building real-time applications using modern technologies like ReactJS and Node.js.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="glass p-6 rounded-2xl text-center hover:bg-blue-500/10"
              >
                <p className="text-4xl font-bold gradient-text mb-1">3</p>
                <p className="text-gray-400 text-sm mt-1">Projects Completed</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="glass p-6 rounded-2xl text-center hover:bg-cyan-500/10"
              >
                <p className="text-4xl font-bold gradient-text mb-1">83.6%</p>
                <p className="text-gray-400 text-sm mt-1">MCA CGPA</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column — Contact + Resume buttons */}
          <motion.div variants={itemVariants} className="flex flex-col gap-4">
            {/* Contact cards */}
            <motion.div
              whileHover={{ x: 6 }}
              className="glass p-5 rounded-2xl flex items-center gap-4 hover:bg-white/10"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-0.5">Location</p>
                <p className="text-white font-semibold">Srivilliputhur, Tamil Nadu, India</p>
              </div>
            </motion.div>

            <motion.a
              href="tel:+919566428247"
              whileHover={{ x: 6 }}
              className="glass p-5 rounded-2xl flex items-center gap-4 hover:bg-white/10"
            >
              <div className="w-11 h-11 rounded-xl bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-0.5">Phone</p>
                <p className="text-white font-semibold">+91 9566428247</p>
              </div>
            </motion.a>

            <motion.a
              href="mailto:msakthi05112003@gmail.com"
              whileHover={{ x: 6 }}
              className="glass p-5 rounded-2xl flex items-center gap-4 hover:bg-white/10"
            >
              <div className="w-11 h-11 rounded-xl bg-pink-500/20 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-pink-400" />
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-0.5">Email</p>
                <p className="text-white font-semibold">msakthi05112003@gmail.com</p>
              </div>
            </motion.a>

            {/* Preview Resume */}
            <motion.a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="mt-2 p-4 rounded-2xl flex items-center justify-center gap-2 group bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-white/10 hover:from-blue-500/30 hover:to-purple-500/30"
            >
              <Eye className="w-5 h-5 text-purple-400 group-hover:text-purple-300" />
              <span className="font-semibold text-white text-sm">Preview Resume</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
