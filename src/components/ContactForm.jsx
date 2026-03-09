import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send } from 'lucide-react'

const ContactForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you! Your message has been sent.')
  }

  return (
    <section className="py-32 px-6 max-w-4xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center mb-20"
      >
        <h2 className="hero-title font-heading text-gray-900 mb-6">Let's Build Something Great Together</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Ready to transform your vision into reality? Get in touch.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-16">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div className="glass-card p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Get In Touch</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <Mail className="text-primary-500 mt-1 flex-shrink-0" size={24} />
                <div>
                  <div className="font-semibold">hello@cpstech.com</div>
                  <div className="text-sm text-gray-500">Business inquiries</div>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Phone className="text-accent-500 mt-1 flex-shrink-0" size={24} />
                <div>
                  <div className="font-semibold">+91 98765 43210</div>
                  <div className="text-sm text-gray-500">Available 24 hours</div>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <MapPin className="text-gray-500 mt-1 flex-shrink-0" size={24} />
                <div>
                  <div className="font-semibold">Hyderabad, Telangana</div>
                  <div className="text-sm text-gray-500">India</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="glass-card p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full p-4 border border-white/30 rounded-xl bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  required
                />
              </div>
              <div>
                <input 
                  type="email" 
                  placeholder="your@email.com" 
                  className="w-full p-4 border border-white/30 rounded-xl bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  required
                />
              </div>
              <div>
                <textarea 
                  rows="5"
                  placeholder="Tell us about your project or question..." 
                  className="w-full p-4 border border-white/30 rounded-xl bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-vertical"
                  required
                />
              </div>
              <motion.button 
                type="submit"
                className="w-full btn-primary flex items-center justify-center space-x-3"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Send size={20} />
                <span>Send Message</span>
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ContactForm
