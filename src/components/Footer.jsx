import { motion } from 'framer-motion'

const Footer = () => (
  <footer className="bg-gradient-to-r from-gray-900 to-primary-900 text-white py-16 px-6">
    <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="space-y-6"
      >
        <div className="text-3xl font-bold bg-gradient-to-r from-accent-400 to-white bg-clip-text text-transparent">
          VS • CPSTECH
        </div>
        <p className="text-gray-300 leading-relaxed">
          Technical Powerhouse: Vision meets execution. 
          Building the future of scalable technology solutions.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        <h4 className="text-xl font-bold">Quick Links</h4>
        <div className="space-y-2">
          <a href="/" className="block hover:text-accent-400 transition-colors">Home</a>
          <a href="/about" className="block hover:text-accent-400 transition-colors">About</a>
          <a href="/services" className="block hover:text-accent-400 transition-colors">Services</a>
          <a href="/contact" className="block hover:text-accent-400 transition-colors">Contact</a>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-4"
      >
        <h4 className="text-xl font-bold">Connect</h4>
        <div className="space-y-2 text-sm">
          <div>hello@cpstech.com</div>
          <div>+91 98765 43210</div>
          <div>Hyderabad, Telangana</div>
        </div>
        <div className="flex space-x-4 pt-4">
          <a href="#" className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center hover:bg-white/40 transition-all">📧</a>
          <a href="#" className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center hover:bg-white/40 transition-all">💼</a>
          <a href="#" className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center hover:bg-white/40 transition-all">🐦</a>
        </div>
      </motion.div>
    </div>
    
    <div className="border-t border-white/10 mt-16 pt-12 text-center text-sm text-gray-400">
      © 2026 Viswa Sahu • CPSTECH Solutions. All rights reserved.
    </div>
  </footer>
)

export default Footer
