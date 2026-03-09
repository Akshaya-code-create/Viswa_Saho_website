import Navbar from '../components/Navbar'
import ServicesGrid from '../components/ServicesGrid'
import TechStackSlider from '../components/TechStackSlider'
import Footer from '../components/Footer'

const Services = () => (
  <div className="bg-bg-light min-h-screen">
    <Navbar />
    <ServicesGrid />
    <TechStackSlider />
    <Footer />
  </div>
)

export default Services
