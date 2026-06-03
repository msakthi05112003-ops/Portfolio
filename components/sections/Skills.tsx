'use client'

import { motion } from 'framer-motion'
import SkillCard from '@/components/ui/SkillCard'
import SectionTitle from '@/components/ui/SectionTitle'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'ReactJS', level: 90 },
        { name: 'CSS', level: 90 },
        { name: 'Tailwind CSS', level: 85 },
      ],
    },
    {
      title: 'Backend',
      skills: [
        { name: 'PHP', level: 85 },
        { name: 'Java', level: 80 },
      ],
    },
    {
      title: 'Databases',
      skills: [
        { name: 'MongoDB', level: 65 },
        { name: 'MySQL', level: 90 },
      ],
    },
    {
      title: 'AI & Automation',
      skills: [
        { name: 'AI Automation', level: 85 },
        { name: 'n8n', level: 80 },
        { name: 'Workflow Automation', level: 85 },
      ],
    },
    {
      title: 'Other',
      skills: [
        { name: 'C', level: 85 },
        { name: 'Problem Solving', level: 90 },
      ],
    },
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
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Skills & Expertise"
          subtitle="Technologies and tools I work with"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
        >
          {skillCategories.map((category, index) => (
            <motion.div key={index} variants={itemVariants} className="h-full">
              <SkillCard category={category} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
