import * as FaIcons from "react-icons/fa";
import AcademicCard from "./AcademicCard";

const AcademicSection = () => {
  return (
    <section className="flex flex-col gap-5 items-center justify-between py-2 px-5 sm:px-10 lg:px-20 mt-20 mb-20">
        <h2 className="text-3xl md:text-5xl text-center font-bold leading-tight">Academics</h2>
        <div className="academicCard flex flex-wrap items-center justify-center gap-2">

            <AcademicCard icon={<FaIcons.FaUserCog size={60} color="#46172F" />} title="Student’s Login" description="The login is designed to be generic and functional, focusing on providing access rather than gathering student information." btnLink="#" />

            <AcademicCard icon={<FaIcons.FaQuestion size={60} color="#46172F" />} title="Franchises Enquiry" description="Join hands with RGYCSP to start your own computer training institute, ensuring quality education, growth, and bright futures." btnLink="#" />

            <AcademicCard icon={<FaIcons.FaPencilRuler size={60} color="#46172F" />} title="Exam Section" description="These exams are designed to measure how much knowledge or skill a test-taker has learned in a particular subject area." btnLink="#" />

            <AcademicCard icon={<FaIcons.FaRegBuilding size={60} color="#46172F" />} title="Center’s Login" description=" If you're still unsure, the best option is to contact the center directly. They should be able to provide you with the correct login information." btnLink="#" />

        </div>
    </section>
  )
}

export default AcademicSection
