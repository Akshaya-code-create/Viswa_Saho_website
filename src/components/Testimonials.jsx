import { motion } from 'framer-motion'

const testimonials = [
  {
    quote: "CPSTECH delivered our platform 40% under budget and 2 weeks ahead of schedule. Exceptional execution.",
    author: "Priya R., CTO",
    company: "ScaleUp Analytics"
  },
  {
    quote: "Viswa's strategic vision combined with flawless technical delivery transformed our go-to-market strategy.",
    author: "Rahul M., Founder", 
    company: "NexGen Health"
  },
  {
    quote: "From MVP to enterprise scale, their team scaled seamlessly with our growth requirements.",
    author: "Anita K., VP Engineering",
    company: "CloudForge"
  }
]

const Testimonials = () => (
  <section className="py-32 px-6 max-w-4xl mx-auto">
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="text-center mb-20"
    >
      <h2 className="hero-title font-heading text-gray-900 mb-6">Trusted by Industry Leaders</h2>
    </motion.div>
    
    <div className="grid md:grid-cols-3 gap-8">
      {testimonials.map((testimonial, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.2 }}
          className="glass-card"
        >
          <p className="text-gray-700 text-lg italic mb-8 leading-relaxed">"{testimonial.quote}"</p>
          <div>
            <div className="font-bold text-gray-900">{testimonial.author}</div>
            <div className="text-gray-500">{testimonial.company}</div>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
)

export default Testimonials
