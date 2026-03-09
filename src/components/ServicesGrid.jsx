import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const services = [
  { title: "Product Engineering", desc: "End-to-end product development from concept to scale", icon: "⚡" },
  { title: "Web Development", desc: "Modern web apps with React, Next.js, Tailwind", icon: "🌐" },
  { title: "AI Solutions", desc: "Machine learning, NLP, computer vision expertise", icon: "🤖" },
  { title: "Cloud Architecture", desc: "AWS, GCP, Azure - scalable infrastructure", icon: "☁️" },
  { title: "DevOps & Automation", desc: "CI/CD pipelines, infrastructure as code", icon: "🚀" },
  { title: "Technical Consulting", desc: "Architecture reviews, tech strategy, team augmentation", icon: "💡" }
]

const ServicesGrid = () => (
  <section className="py-32 px-6 max-w-7xl mx-auto">
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="text-center mb-32"
    >
      <h2 className="hero-title font-heading text-gray-900 mb-6">Technical Excellence Delivered</h2>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto">
        From strategy to execution, we build what scales.
      </p>
    </motion.div>
    
    <div className="grid md:grid-cols-3 gap-8">
      {services.map((service, i) => (
        <motion.div 
          key={service.title}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ y: -10, transition: { duration: 0.3 } }}
          className="glass-card group cursor-pointer"
        >
          <div className="text-4xl mb-6">{service.icon}</div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-500 transition-colors">{service.title}</h3>
          <p className="text-gray-600 mb-8">{service.desc}</p>
          <div className="flex items-center text-primary-500 font-semibold group-hover:translate-x-2 transition-transform">
            Learn More <ArrowRight size={20} className="ml-2" />
          </div>
        </motion.div>
      ))}
    </div>
  </section>
)

export default ServicesGrid
