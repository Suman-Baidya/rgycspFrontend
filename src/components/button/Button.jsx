import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const Button = ({ btnText, btnLink }) => {
  return (
    <Link to={btnLink} className="inline-block">
      <button
        className="px-6 py-2 border-3 border-black text-black font-bold rounded-md
                 hover:bg-black hover:text-white
                 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2
                 active:scale-95 transition duration-200 ease-in-out flex items-center gap-1.5"
      >
        {btnText} 
        <FaArrowRight size={16} />
      </button>
    </Link>
  );
};

export default Button;
