import React from "react";

const SuccessDetailsCard = ({ icon, numberTitle, description }) => {
  return (
    <div className="flex flex-col items-center justify-between text-center gap-2 py-5 px-2 sm:px-2 md:px-5">
      <div className="bg-[#3749AB] hover:bg-[#73FBFD] text-[#73FBFD] hover:text-[#3749AB] p-5 rounded-full -mb-16 z-20 transition duration-300 ease-in-out shadow-sm shadow-[#73FBFD]">
        {icon}
      </div>
      <div className="w-[280px] flex flex-col items-center justify-center gap-2 border-2 rounded-2xl border-[#73FBFD] shadow-sm hover:shadow-xl shadow-[#73FBFD] p-5 pt-18 transition duration-100 ease-in-out">
        <h3 className="text-6xl font-bold">{numberTitle}</h3>
        <p className="text-[#73FBFD]">{description}</p> 
      </div>
    </div>
  );
};

export default SuccessDetailsCard;
