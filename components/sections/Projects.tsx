'use client'

import { motion } from 'framer-motion'
import ProjectCard from '@/components/ui/ProjectCard'
import SectionTitle from '@/components/ui/SectionTitle'
import { ExternalLink } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: 'Srivi Crackers',
      description:
        'A premium e-commerce platform for fireworks and crackers with real-time order tracking and SMS notifications.',
      tech: ['ReactJS', 'MongoDB', 'Twilio API', 'Node.js'],
      features: [
        'Product catalog with advanced filtering',
        'Real-time order alerts via SMS',
        'Order summary and tracking',
        'Responsive design',
        'Secure payment integration',
      ],
      image: '🎆',
      links: {
        demo: '#',
        github: '#',
      },
    },
    {
      title: 'Jerry Mens World',
      description:
        'Full-featured e-commerce platform specializing in men\'s fashion with complete authentication and order management system.',
      tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      features: [
        'User authentication system',
        'Product management',
        'Shopping cart functionality',
        'Order processing',
        'Admin dashboard',
        'Payment integration',
      ],
      image: '👔',
      links: {
        demo: '#',
        github: '#',
      },
    },
    {
      title: 'AI Automation Workflow',
      description:
        'Enterprise workflow automation solution using n8n for automating business processes and API integrations.',
      tech: ['n8n', 'API Integration', 'AI Automation', 'Node.js'],
      features: [
        'Complex workflow automation',
        'Multi-step API integrations',
        'Data transformation',
        'Error handling',
        'Scheduled tasks',
        'Real-time monitoring',
      ],
      image: '⚙️',
      links: {
        demo: '#',
        github: '#',
      },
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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Featured Projects"
          subtitle="Showcasing my best work and innovations"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
        >
          {projects.map((project, index) => (
            <motion.div key={index} variants={itemVariants}>
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>

        {/* View All Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 glass rounded-full font-semibold hover:bg-white/10"
          >
            View All Projects
            <ExternalLink className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
