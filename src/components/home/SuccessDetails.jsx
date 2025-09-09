import SuccessDetailsCard from './SuccessDetailsCard'
import * as FaIcons from "react-icons/fa";

const SuccessDetails = () => {
  return (
    <section className='bg-[#030822] text-white py-20 px-5 sm:px-10 lg:px-20 mt-20 mb-20 flex flex-wrap items-center justify-center gap-2'>
        <SuccessDetailsCard icon={<FaIcons.FaUserGraduate size={80} />} numberTitle="5000+" description="Successfully Certified and Trained Students" />
        <SuccessDetailsCard icon={<FaIcons.FaChalkboardTeacher size={80} />} numberTitle="100+" description="Basic to Advance level Courses Available" />
        <SuccessDetailsCard icon={<FaIcons.FaGlobe size={80} />} numberTitle="300+" description="Study and Training Centers all over India" />
        <SuccessDetailsCard icon={<FaIcons.FaAward size={80} />} numberTitle="50+" description="Awards Won by RGYCSP Over the Years" />  
    </section>
  )
}

export default SuccessDetails
