import { motion } from 'framer-motion'
import { ArrowRight, Check, Zap } from 'lucide-react'
import ViswaLogo from '../assets/Vishwalogo.png'
import CptechLogo from '../assets/CPtech.png'

const HeroSplit = () => {
  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-6 max-w-7xl mx-auto relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-white to-accent-500/5" />
      <div className="absolute right-1/3 top-1/4 h-96 w-96 bg-gradient-to-br from-accent-500/20 to-primary-500/20 rotate-12 blur-xl -z-10" />
      
      <div className="grid md:grid-cols-12 items-center gap-16 w-full relative z-10">
        {/* VISWA SAHU - Left 7/12 */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.8 }}
          className="md:col-span-7 space-y-8"
        >
          <div className="glass-card max-w-4xl flex flex-col lg:flex-row items-center gap-12 p-12">
            {/* Your Vishwalogo.png */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="flex-shrink-0 w-72 h-96"
            >
              <img 
                src={ViswaLogo}
                alt="Viswa Sahu - Thought Leader"
                className="w-full h-full object-contain rounded-2xl shadow-2xl border-4 border-white/50 bg-white/50 p-6"
              />
            </motion.div>
            
            {/* Text Content */}
            <div className="flex-1 space-y-6 lg:pl-8">
              <h1 className="hero-title font-heading bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6 leading-tight">
                Viswa Sahu
              </h1>
              <p className="text-2xl font-bold text-gray-800 mb-6">Thought Leader in Technology & Innovation</p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                With over a decade bridging vision ↔ execution, Viswa empowers businesses to harness technology as competitive advantage. Founder. Mentor. Relentless innovator.
              </p>
              <motion.a 
                href="/about" 
                className="btn-primary inline-flex items-center space-x-3"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Learn More</span>
                <ArrowRight size={20} />
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Lightning Divider */}
        <div className="hidden md:block md:col-span-1 flex flex-col items-center justify-center h-32 mx-auto">
          <div className="w-px h-16 bg-gradient-to-b from-primary-400 to-accent-500" />
          <motion.div 
            animate={{ rotate: [0, 10, -10, 0] }} 
            transition={{ repeat: Infinity, duration: 3 }}
            className="mx-2 mt-4"
          >
            <Zap size={28} className="text-accent-500 drop-shadow-lg" />
          </motion.div>
          <div className="w-px h-16 bg-gradient-to-t from-accent-500 to-primary-400" />
        </div>

        {/* CPSTECH - Right 4/12 */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:col-span-4"
        >
          <div className="glass-card p-12 relative overflow-hidden">
            {/* Subtle CPtech.png background */}
            <div className="absolute inset-0 opacity-10 mix-blend-overlay">
              <img 
                src={CptechLogo}
                alt="CPSTECH Solutions"
                className="w-64 h-64 object-contain mx-auto mt-16"
              />
            </div>
            
            <div className="relative z-10 text-center">
              {/* Prominent CPtech.png logo */}
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mb-12"
              >
                <img 
                  src={CptechLogo}
                  alt="CPSTECH Logo"
                  className="w-32 h-32 mx-auto object-contain drop-shadow-2xl bg-white/80 rounded-2xl p-4"
                />
              </motion.div>
              
              <h2 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-gray-800 bg-clip-text text-transparent mb-6">
                CPSTECH SOLUTIONS
              </h2>
              <p className="text-xl font-semibold text-gray-700 mb-12">Your Technical Execution Engine</p>
              
              <div className="space-y-4 mb-12">
                {[
                  "Agile delivery — on time, every time",
                  "Full-stack across 15+ technologies", 
                  "Teams that scale with growth",
                  "Transparent communication, zero guesswork"
                ].map((item, i) => (
                  <motion.div key={i} className="flex items-center justify-center space-x-3 text-gray-700 pl-4" 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <Check size={20} className="text-accent-500 flex-shrink-0" />
                    <span className="text-left">{item}</span>
                  </motion.div>
                ))}
              </div>
              
              <motion.a 
                href="/services" 
                className="w-full btn-primary justify-center inline-flex items-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSplit
