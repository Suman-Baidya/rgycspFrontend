import "./navbar.css";
import { Link } from "react-router-dom";
import * as FaIcons from "react-icons/fa";

import siteData from "/siteData.json";

const Navbar = () => {
  const { navLinks, email, phone, socialLinks, images } = siteData;
  const logoUrl = images.logo || null;
  const spgtLogoUrl = images.spgtLogo || null;

  return (
    <nav className="w-full z-50 transition-all duration-300">
      {/* UPPER MENU START */}
      <div className="upperMenu flex justify-between py-2 px-5 sm:px-10 lg:px-20">
        <div className="left-contact flex justify-between gap-2 md:gap-5 items-baseline">
          <div className="call">
            <a href={`tel:${phone}`} className="flex items-center">
              <FaIcons.FaPhoneAlt size={18} style={{ marginRight: "8px" }} />
              <span className="hidden md:block">{phone}</span>
            </a>
          </div>
          <div className="mail">
            <a href={`mailto:${email}`} className="flex items-center">
              <FaIcons.FaEnvelope size={20} style={{ marginRight: "8px" }} />
              <span className="hidden md:block">{email}</span>
            </a>
          </div>
        </div>
        <div className="right-social flex justify-between gap-3">
          {socialLinks.map(({ name, url, icon }, index) => {
            const IconComponent = FaIcons[icon];
            return (
              <a
                key={index}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                title={name}
              >
                {IconComponent ? (
                  <IconComponent size={20} color="#fff" />
                ) : null}
              </a>
            );
          })}
        </div>
      </div>
      {/* UPPER MENU END */}
      {/* MIDDLE MENU START */}
      <div className="hidden md:flex justify-between items-center h-16 md:h-24 px-5 sm:px-10 lg:px-20">
        <div className="leftLogo flex justify-between items-center">
          {/* <!-- Logo --> */}
          <Link to="/" className="w-[70px]">
            <img src={logoUrl} alt="Logo" />
          </Link>
          <div className="name flex flex-col ml-2 text-sm sm:text-base">
            <span className="text-[45px] font-extrabold leading-[1]">
              Rajeev Gandhi Youth
            </span>
            <span className="text-[34px] font-extrabold leading-[1]">
              Computer Shiksha Parishad
            </span>
          </div>
        </div>

        <div className="rightLogo flex justify-between items-center">
          <Link to="/" className="w-[70px]">
            <img src={spgtLogoUrl} alt="SPGT Logo" />
          </Link>
        </div>
      </div>
      {/* MIDDLE MENU END */}
      {/* LOWER MENU START */}
      <div className="lowerMenu hidden md:flex justify-between items-center py-2 px-5 sm:px-10 lg:px-20">
        {/* <!-- Navbar Links (Desktop) --> */}
        <ul className="hidden md:flex gap-4 font-semibold">
          {navLinks.map((link, index) => (
            <li key={index}>
              <Link to={link.path} className="nav-link">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
          <button className="hidden md:flex justify-center items-center border gap-2 text-lg px-4 py-1 rounded-[5px] font-semibold">
            <FaIcons.FaUser size={20} />
            Login
          </button>
        </div>
      </div>
      {/* LOWER MENU END */}
      {/* Mobile Screen Nav */}

      <div className="mobileMenu md:hidden flex justify-between px-5 sm:px-10 shadow py-1">
        {/*  Mobile Hamburger Menu  */}

        <div className="mobileLogo w-[70px]">
          <Link to="/">
            <img src={logoUrl} alt="Logo" />
          </Link>
        </div>

        <div className="flex items-center gap-5">
          <button className="flex justify-center items-center border gap-1 text-lg px-2 py-1 rounded-[5px] font-semibold">
            <FaIcons.FaUser size={20} />
            Login
          </button>

          <button
            className="cursor-pointer hamburger-btn"
            onClick="toggleMenu()"
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
