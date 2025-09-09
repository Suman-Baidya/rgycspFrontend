import React from "react";
import { FaArrowCircleRight, FaRegArrowAltCircleRight } from "react-icons/fa";

const AcademicCard = ({ icon, title, description, btnLink }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-2 p-2 mt-2 md:mt-8 hover:border hover:border-gray-300 rounded-lg  hover:shadow-xl transition-shadow duration-300 w-[300px] h-auto md:h-[300px] text-center">
      {icon}
      <h3 className="text-2xl text-center font-bold leading-tight">{title}</h3>
      <p>{description}</p>
      <a
        href={btnLink}
        className="text-black font-semibold hover:text-blue-800 hover:underline flex items-center gap-1 mt-2"
      >
        Learn More
        <FaRegArrowAltCircleRight size={20} />
      </a>
    </div>
  );
};

export default AcademicCard;
