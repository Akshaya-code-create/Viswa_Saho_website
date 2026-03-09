import Navbar from '../components/Navbar'
import HeroSplit from '../components/HeroSplit'
import AboutSection from '../components/AboutSection'
import Footer from '../components/Footer'

const About = () => (
  <div className="bg-bg-light min-h-screen">
    <Navbar />
    <HeroSplit />
    <AboutSection fullPage={true} />
    <Footer />
  </div>
)

export default About
