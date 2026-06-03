'use client'

import { motion } from 'framer-motion'
import SectionTitle from '@/components/ui/SectionTitle'
import { GraduationCap } from 'lucide-react'

const Education = () => {
  const education = [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Ayya Nadar Janaki Ammal College',
      period: '2024 - Present',
      percentage: '83.6%',
      highlights: [
        'Focused on Full Stack Development',
        'Specialization in AI and Automation',
        'Active in academic projects and skill development',
      ],
    },
    {
      degree: 'Bachelor of Science in Computer Science (B.Sc)',
      institution: 'Ayya Nadar Janaki Ammal College',
      period: '2021 - 2024',
      percentage: '73%',
      highlights: [
        'Strong foundation in computer science fundamentals',
        'Completed capstone projects',
        'Participated in technical workshops',
      ],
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Education"
          subtitle="My academic journey and achievements"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-8 mt-12"
        >
          {education.map((edu, index) => (
            <motion.div key={index} variants={itemVariants}>
              <div className="glass p-8 rounded-2xl">
                <div className="flex items-start gap-6">
                  <div className="p-4 glass rounded-xl flex-shrink-0">
                    <GraduationCap className="w-8 h-8 text-blue-400" />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2">
                          {edu.degree}
                        </h3>
                        <p className="text-lg text-blue-400 font-semibold">
                          {edu.institution}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-gray-400 text-sm mb-2">{edu.period}</p>
                        <div className="bg-gradient-to-r from-blue-500 to-purple-500 px-4 py-2 rounded-lg inline-block">
                          <p className="text-white font-bold">{edu.percentage}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {edu.highlights.map((highlight, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 * idx }}
                          className="flex items-center gap-2 text-gray-300"
                        >
                          <span className="w-2 h-2 bg-blue-400 rounded-full" />
                          {highlight}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Education
