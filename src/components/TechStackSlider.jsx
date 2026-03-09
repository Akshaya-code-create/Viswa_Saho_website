import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'

const techStack = [
  "React", "Next.js", "Tailwind", "Node.js", "Python", "AWS", 
  "Docker", "Kubernetes", "PostgreSQL", "MongoDB", "TypeScript",
  "Framer Motion", "Vercel", "GitHub", "Figma"
]

const TechStackSlider = () => {
  const containerRef = useRef(null)

  return (
    <section className="py-24 px-6 bg-gradient-to-r from-primary-500/5 to-accent-500/5">
      <div className="max-w-7xl mx-auto">
        <motion.h3 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-center text-gray-900 mb-16"
        >
          Powered by Industry Leading Tech
        </motion.h3>
        
        <div className="overflow-hidden">
          <motion.div 
            className="flex"
            animate={{
              x: ["0%", "-100%"],
              transition: {
                duration: 40,
                repeat: Infinity,
                ease: "linear"
              }
            }}
          >
            {[...techStack, ...techStack].map((tech, i) => (
              <div key={i} className="flex-shrink-0 px-8 py-12 text-2xl font-bold text-gray-800 uppercase tracking-wider">
                {tech}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default TechStackSlider
