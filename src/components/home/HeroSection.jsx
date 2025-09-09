import siteData from '/siteData.json';
import * as FaIcons from "react-icons/fa";
import './heroSection.css'
import HeroCard from './HeroCard';

const HeroSection = () => {
  const { images } = siteData;
  const heroBannerUrl = images.heroBanner || '';
  return (
    <section>
      <div className='flex flex-col items-center justify-center h-[80vh] text-white'>
        <img src={heroBannerUrl} className="w-full h-full object-cover" alt="This is Hero Banner" />
      </div>

      <div className="heroBottomCards flex flex-wrap items-center justify-center gap-4 sm:6 md:gap-10 p-6 mx-8 -mt-30 relative z-10">

          <HeroCard icon={<FaIcons.FaIdCard size={60} color="#73FBFD" />} title="Students Registration" />
          <HeroCard icon={<FaIcons.FaGraduationCap size={60} color="#73FBFD" />} title="Certificate Verification" />
          <HeroCard icon={<FaIcons.FaCertificate size={60} color="#73FBFD" />} title="Marksheet Verification" />
          <HeroCard icon={<FaIcons.FaLaptop size={60} color="#73FBFD" />} title="Watch Our Classes" />

      </div>
    </section>
  )
}

export default HeroSection
