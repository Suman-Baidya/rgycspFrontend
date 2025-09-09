import { FaClock, FaRegArrowAltCircleRight } from "react-icons/fa";

const CoursesCard = ({ courseBanner, title, duration, description }) => {
  return (
    <div className="courseCard bg-white flex flex-col gap-3 max-w-[300px] rounded-lg overflow-hidden shadow-black shadow-md hover:shadow-2xl transition-shadow duration-300">
      <img src={courseBanner} alt={title} />
      <div className="cardDetails p-3 flex flex-col gap-2">
        <div className="title flex items-center justify-between">
          <h3 className="text-xl text-blue-950 font-bold w-[200px]">{title}</h3>
          <p className="flex justify-between items-center gap-0.5 text-[14px]">
            <FaClock />
            {duration}
          </p>
        </div>
        <p>{description}</p>
        <div className="buttons flex justify-between border-t border-gray-600">
          <a
            href={"#"}
            className="text-black font-semibold hover:text-blue-800 hover:underline flex items-center gap-1 mt-2"
          >
            Enroll Now
            <FaRegArrowAltCircleRight size={20} />
          </a>
          <a
            href={"#"}
            className="text-black font-semibold hover:text-blue-800 hover:underline flex items-center gap-1 mt-2"
          >
            See Details
            <FaRegArrowAltCircleRight size={20} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default CoursesCard;
