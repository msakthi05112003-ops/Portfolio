'use client'

import { motion } from 'framer-motion'

interface SkillCardProps {
  category: {
    title: string
    skills: Array<{
      name: string
      level: number
    }>
  }
}

const SkillCard = ({ category }: SkillCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -10 }}
      className="glass p-6 rounded-2xl group hover:bg-white/10 h-full flex flex-col"
    >
      <h3 className="text-2xl font-bold text-white mb-6 text-center">
        {category.title}
      </h3>

      <div className="space-y-5">
        {category.skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-300 font-semibold">{skill.name}</span>
              <span className="text-blue-400 font-bold text-sm">{skill.level}%</span>
            </div>

            {/* Skill Bar */}
            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1.5, delay: index * 0.1 + 0.2 }}
                className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default SkillCard
