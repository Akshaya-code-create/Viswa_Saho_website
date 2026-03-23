import { motion } from 'framer-motion'
import { ArrowRight, Check, Zap } from 'lucide-react'

const HeroSplit = () => {
  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-6 max-w-7xl mx-auto relative overflow-hidden">
      
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-white to-accent-500/5" />
      <div className="absolute right-1/3 top-1/4 h-96 w-96 bg-gradient-to-br from-accent-500/20 to-primary-500/20 rotate-12 blur-xl -z-10" />
      
      <div className="grid md:grid-cols-12 items-center gap-16 w-full relative z-10">

        {/* LEFT */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.8 }}
          className="md:col-span-7 space-y-8"
        >
          <div className="glass-card max-w-4xl flex flex-col lg:flex-row items-center gap-12 p-12">

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="flex-shrink-0 w-72 h-96"
            >
              <img 
                src="/Vishwalogo.png"
                alt="Viswa Sahu"
                className="w-full h-full object-contain rounded-2xl shadow-2xl border-4 border-white/50 bg-white/50 p-6"
              />
            </motion.div>

            <div className="flex-1 space-y-6 lg:pl-8">
              <h1 className="hero-title font-heading bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Viswa Sahu
              </h1>

              <p className="text-2xl font-bold text-gray-800">
                Thought Leader in Technology & Innovation
              </p>

              <p className="text-gray-600 text-lg leading-relaxed">
                With over a decade bridging vision ↔ execution, Viswa empowers businesses to harness technology as competitive advantage.
              </p>

              <motion.a 
                href="/about" 
                className="btn-primary inline-flex items-center space-x-3"
                whileHover={{ scale: 1.05 }}
              >
                <span>Learn More</span>
                <ArrowRight size={20} />
              </motion.a>
            </div>

          </div>
        </motion.div>

        {/* DIVIDER */}
        <div className="hidden md:block md:col-span-1 flex flex-col items-center justify-center h-32">
          <div className="w-px h-16 bg-gradient-to-b from-primary-400 to-accent-500" />
          <Zap size={28} className="text-accent-500 mt-4" />
          <div className="w-px h-16 bg-gradient-to-t from-accent-500 to-primary-400" />
        </div>

        {/* RIGHT */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:col-span-4"
        >
          <div className="glass-card p-12 relative overflow-hidden">

            <div className="absolute inset-0 opacity-10">
              <img src="/CPtech.png" className="w-64 h-64 mx-auto mt-16" />
            </div>

            <div className="relative z-10 text-center">

              <img 
                src="/CPtech.png"
                className="w-32 h-32 mx-auto mb-8 bg-white/80 rounded-2xl p-4"
              />

              <h2 className="text-3xl font-bold mb-4">
                CPSTECH SOLUTIONS
              </h2>

              <p className="text-xl text-gray-700 mb-8">
                Your Technical Execution Engine
              </p>

              <motion.a 
                href="/services" 
                className="btn-primary inline-flex"
                whileHover={{ scale: 1.05 }}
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