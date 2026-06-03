'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'

interface ProjectCardProps {
  project: {
    title: string
    description: string
    tech: string[]
    features: string[]
    image: string
    links: {
      demo: string
      github: string
    }
  }
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="glass rounded-2xl overflow-hidden group hover:bg-white/10 h-full flex flex-col"
    >
      {/* Project Image/Icon */}
      <motion.div
        className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 h-40 flex items-center justify-center text-6xl group-hover:bg-blue-500/30 transition-colors"
        whileHover={{ scale: 1.1 }}
      >
        {project.image}
      </motion.div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        {/* Title and Description */}
        <h3 className="text-xl font-bold text-white mb-2 group-hover:gradient-text transition-all">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm mb-4 leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-semibold"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Features */}
        <div className="mb-4 space-y-1">
          <p className="text-xs text-gray-400 font-semibold uppercase">Key Features:</p>
          <ul className="space-y-1">
            {project.features.slice(0, 3).map((feature, index) => (
              <li key={index} className="text-xs text-gray-300 flex items-center gap-2">
                <span className="w-1 h-1 bg-blue-400 rounded-full" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Links */}
        <div className="flex gap-3 pt-4 border-t border-white/10">
          <motion.a
            href={project.links.demo}
            whileHover={{ scale: 1.05 }}
            className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-glow"
          >
            <ExternalLink className="w-4 h-4" />
            Demo
          </motion.a>
          <motion.a
            href={project.links.github}
            whileHover={{ scale: 1.05 }}
            className="flex-1 px-4 py-2 border border-white/20 text-white rounded-lg font-semibold text-sm flex items-center justify-center gap-2 hover:bg-white/10"
          >
            <Github className="w-4 h-4" />
            Code
          </motion.a>
        </div>
      </div>
    </motion.div>
  )
}

export default ProjectCard
