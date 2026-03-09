import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Contact', href: '/contact' }
  ]

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }} 
        animate={{ y: 0 }} 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-md ${
          scrolled 
            ? 'bg-white/80 shadow-xl border-b border-white/20' 
            : 'bg-white/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">
            Vishwa Sahu
            CPSTECH SOLUTIONS
          </div>
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <a key={item.name} href={item.href} className="text-gray-700 hover:text-primary-500 font-medium transition-colors">
                {item.name}
              </a>
            ))}
          </div>
          <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }} 
            animate={{ opacity: 1, height: 'auto' }}
            className="md:hidden bg-white/95 backdrop-blur-md border-t border-white/20"
          >
            <div className="px-6 py-8 space-y-4">
              {navItems.map((item) => (
                <a key={item.name} href={item.href} className="block py-3 text-lg font-semibold text-gray-700 hover:text-primary-500" onClick={() => setMobileOpen(false)}>
                  {item.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40">
        <div className="glass-card inline-flex space-x-2 p-2 rounded-full">
          {navItems.map((item) => (
            <a key={item.name} href={item.href} className="p-3 rounded-xl bg-white/50 hover:bg-white/80 transition-all text-sm font-medium text-gray-800 min-h-[44px] flex items-center justify-center">
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </>
  )
}

export default Navbar
