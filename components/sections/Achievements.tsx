'use client'

import { motion } from 'framer-motion'
import SectionTitle from '@/components/ui/SectionTitle'
import { Trophy, Star } from 'lucide-react'

const Achievements = () => {
  const achievements = [
    {
      title: 'Skill Expo 2K25',
      subtitle: 'State-Level Participant',
      description:
        'Represented my institution at the prestigious Skill Expo 2K25, showcasing technical skills and innovation to industry experts and recruiters.',
      icon: Trophy,
      color: 'from-blue-500 to-cyan-500',
      year: '2025',
    },
    {
      title: 'NPTEL Problem Solving',
      subtitle: 'Through C Programming',
      description:
        'Successfully completed the NPTEL online course on Problem Solving Through C Programming, mastering data structures, algorithms, and computational thinking.',
      icon: Star,
      color: 'from-purple-500 to-pink-500',
      year: '2026',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Achievements"
          subtitle="Recognition and accomplishments"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 gap-8 mt-12"
        >
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <motion.div key={index} variants={itemVariants} className="h-full">
                <motion.div
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="glass p-8 rounded-2xl group hover:bg-white/10 h-full flex flex-col"
                >
                  {/* Icon */}
                  <motion.div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-r ${achievement.color} flex items-center justify-center mb-6 group-hover:shadow-glow`}
                    whileHover={{ rotate: 10 }}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {achievement.title}
                  </h3>
                  <p className={`text-lg font-semibold bg-gradient-to-r ${achievement.color} bg-clip-text text-transparent mb-4`}>
                    {achievement.subtitle}
                  </p>

                  <p className="text-gray-300 mb-4 leading-relaxed flex-1">
                    {achievement.description}
                  </p>

                  {/* Year Badge */}
                  <div className="inline-block px-4 py-2 glass rounded-full text-sm font-semibold text-blue-400 mt-auto">
                    {achievement.year}
                  </div>
                </motion.div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Achievements
