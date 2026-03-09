import Navbar from '../components/Navbar'
import HeroSplit from '../components/HeroSplit'
import AboutSection from '../components/AboutSection'
import ServicesGrid from '../components/ServicesGrid'
import TechStackSlider from '../components/TechStackSlider'
import Testimonials from '../components/Testimonials'
import ContactForm from '../components/ContactForm'
import Footer from '../components/Footer'

const Home = () => (
  <div className="bg-bg-light min-h-screen">
    <Navbar />
    <HeroSplit />
    <AboutSection />
    <ServicesGrid />
    <TechStackSlider />
    <Testimonials />
    <ContactForm />
    <Footer />
  </div>
)

export default Home
