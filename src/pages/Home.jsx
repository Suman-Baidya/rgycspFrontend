import Navbar from '../components/navbar/Navbar'
import HeroSection from '../components/home/HeroSection'
import AcademicSection from '../components/home/AcademicSection'
import OnlineEducation from '../components/home/OnlineEducation'
import CoursesHomePage from '../components/courses/CoursesHomePage'
import SuccessDetails from '../components/home/SuccessDetails'
import Testimonial from '../components/home/Testimonial'
import GalleryForHomePage from '../components/gallery/GalleryForHomePage'
import Footer from '../components/footer/Footer'
import AboutPage from '../components/about/AboutPage'

const Home = () => {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <AcademicSection />
      <AboutPage />
      <OnlineEducation />
      <CoursesHomePage />
      <SuccessDetails />
      <Testimonial />
      <GalleryForHomePage />
      <Footer />
    </div>
  )
}

export default Home
