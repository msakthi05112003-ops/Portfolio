'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowDown, Linkedin, Mail } from 'lucide-react'

const Hero = () => {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative pt-20 overflow-hidden"
    >
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-80 h-80 bg-blue-500/15 rounded-full blur-3xl"
          animate={{ x: [0, 80, 0], y: [0, 40, 0] }}
          transition={{ duration: 22, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-80 h-80 bg-purple-500/15 rounded-full blur-3xl"
          animate={{ x: [0, -80, 0], y: [0, -40, 0] }}
          transition={{ duration: 28, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500/8 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 18, repeat: Infinity }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center"
        >
          {/* Left — Text content */}
          <motion.div variants={itemVariants} className="text-center md:text-left order-2 md:order-1">
            <motion.p
              variants={itemVariants}
              className="text-blue-400 font-mono text-sm tracking-widest mb-3 uppercase"
            >
              &lt; Hello World /&gt;
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            >
              Hi, I'm{' '}
              <span className="gradient-text">Sakthivel M</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-base md:text-lg text-gray-300 mb-2">
              <span className="font-semibold text-blue-400">MCA Student</span>{' '}·{' '}
              <span className="font-semibold text-purple-400">Full Stack Developer</span>{' '}·{' '}
              <span className="font-semibold text-pink-400">AI Automation</span>
            </motion.p>

            <motion.p variants={itemVariants} className="text-sm md:text-base text-gray-400 mb-8">
              Building innovative web solutions with ReactJS, AI Automation, and Enterprise Integration
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mb-8"
            >
              <motion.button
                onClick={scrollToAbout}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-7 py-3.5 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full font-semibold hover:shadow-glow transition-all"
              >
                Explore My Work
              </motion.button>
              <motion.a
                href="mailto:msakthi05112003@gmail.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-7 py-3.5 glass rounded-full font-semibold hover:bg-white/20 transition-all text-center"
              >
                Get In Touch
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex gap-4 justify-center md:justify-start"
            >
              <motion.a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                className="p-3 glass rounded-full hover:bg-blue-500/20"
              >
                <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              </motion.a>
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                className="p-3 glass rounded-full hover:bg-purple-500/20"
              >
                <Linkedin className="w-5 h-5 text-purple-400" />
              </motion.a>
              <motion.a
                href="mailto:msakthi05112003@gmail.com"
                whileHover={{ scale: 1.2, rotate: 5 }}
                className="p-3 glass rounded-full hover:bg-pink-500/20"
              >
                <Mail className="w-5 h-5 text-pink-400" />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right — Photo card */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center order-1 md:order-2"
          >
            <div className="relative">
              {/* Outer glow */}
              <motion.div
                className="absolute -inset-3 rounded-3xl opacity-50"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%)',
                  filter: 'blur(18px)',
                }}
                animate={{ opacity: [0.4, 0.65, 0.4] }}
                transition={{ duration: 4, repeat: Infinity }}
              />

              {/* Gradient border */}
              <div className="absolute -inset-[3px] rounded-3xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500" />

              {/* Photo card */}
              <div className="relative w-64 h-80 sm:w-72 sm:h-96 md:w-80 md:h-[430px] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/assets/images/sakthivel.jpeg"
                  alt="Sakthivel M"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>

              {/* Bottom name tag */}
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 glass px-5 py-2 rounded-full z-20 whitespace-nowrap">
                <span className="text-white font-semibold text-sm">Sakthivel M</span>
                <span className="text-blue-400 font-mono text-xs ml-2">· Dev</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ opacity: { delay: 1.5 }, y: { duration: 2, repeat: Infinity } }}
          className="flex justify-center mt-20"
        >
          <button onClick={scrollToAbout} className="p-3 glass rounded-full hover:bg-white/10">
            <ArrowDown className="w-5 h-5 text-blue-400" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
