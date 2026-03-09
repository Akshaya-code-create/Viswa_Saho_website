import { motion } from 'framer-motion'

const AboutSection = ({ fullPage = false }) => (
  <section className="py-32 px-6 max-w-7xl mx-auto">
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="text-center mb-20"
    >
      <h2 className="hero-title font-heading text-gray-900 mb-6">The Vision Behind the Execution</h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto">
        A decade of bridging strategy and engineering excellence.
      </p>
    </motion.div>

    <div className="grid lg:grid-cols-2 gap-16 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="space-y-8"
      >
        <div className="glass-card">
          <h3 className="text-3xl font-bold text-gray-900 mb-6">Viswa Sahu</h3>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            Visionary technologist passionate about bridging strategy and engineering. 
            With leadership experience across startups and enterprises, Viswa combines 
            technical depth with business acumen to deliver transformative solutions.
          </p>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="font-bold text-primary-500">Mission</div>
              <div className="text-gray-600">Empower businesses through technology</div>
            </div>
            <div>
              <div className="font-bold text-accent-500">Vision</div>
              <div className="text-gray-600">Technical excellence at scale</div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="space-y-8"
      >
        <div className="glass-card">
          <h3 className="text-3xl font-bold text-gray-900 mb-6">CPSTECH Execution Model</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: "⚡", title: "Precision Delivery", desc: "Agile methodology with strict timelines" },
              { icon: "🔧", title: "Full-Stack Expertise", desc: "15+ technologies across frontend, backend, infra" },
              { icon: "📈", title: "Scalable Teams", desc: "Dedicated squads that grow with you" },
              { icon: "💎", title: "Zero Guesswork", desc: "Transparent communication throughout" }
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/50 hover:bg-white/70 transition-all">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  </section>
)

export default AboutSection
