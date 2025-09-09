import { FaHandPointRight } from "react-icons/fa";
import * as FaIcons from "react-icons/fa";
import { Link } from "react-router-dom";
import siteData from "/siteData.json";

const Footer = () => {
  const {
    footerQuickLinks,
    images,
    socialLinks,
    phone,
    whatsapp,
    email,
    address,
  } = siteData;
  const logo = images.logo || null;
  return (
    <footer className="text-white mt-10">
      <div className="flex flex-wrap justify-between items-baseline  bg-[#020b3a] text-white py-10 px-5 sm:px-10 lg:px-20 mt-20">
        {/* Quick Links */}
        <div className="w-[100%] md:w-[25%] lg:w-[20%] mb-10 md:mb-0">
          <ul>
            {footerQuickLinks.map(({ label, path }, index) => {
              return (
                <li key={index} className="mb-1 text-[#73FBFD]">
                  <Link to={path} className="hover:underline">
                    <FaHandPointRight className="inline mr-2" />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Footer About */}
        <div className="footerAbout mt-10 md:mt-0 text-center flex flex-col items-center gap-2">
          <Link to={"/"}>
            <img src={logo} alt="" className="w-28" />
          </Link>
          <h2 className="font-bold flex flex-col items-center gap-1">
            <span className="text-3xl md:text-5xl">Rajeev Gandhi Youth</span>
            <span className="text-2xl md:text-4xl">Computer Shiksha Parishad</span>
          </h2>
          <div className="address text-amber-300 mt-3 flex flex-col gap-2">
            <div className="call">
              <a href={`tel:${phone}`} className="flex items-center">
                <FaIcons.FaPhoneAlt size={18} style={{ marginRight: "8px" }} />
                <span>{phone}</span>
              </a>
            </div>
            <div className="whatsapp">
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center"
              >
                <FaIcons.FaWhatsapp size={22} style={{ marginRight: "8px" }} />
                <span>{whatsapp}</span>
              </a>
            </div>
            <div className="mail">
              <a href={`mailto:${email}`} className="flex items-center">
                <FaIcons.FaEnvelope size={20} style={{ marginRight: "8px" }} />
                <span>{email}</span>
              </a>
            </div>
            <div className="location flex items-center justify-center">
              <a href={`mailto:${email}`} className="flex items-center">
                <FaIcons.FaMapMarked size={20} style={{ marginRight: "8px" }} />
                <span>{address}</span>
              </a>
            </div>
          </div>
          {/* Social Links */}
          <div className="flex justify-center gap-3 mt-3 border-t pt-3">
            {socialLinks.map(({ name, url, icon }, index) => {
              const IconComponent = FaIcons[icon];
              return (
                <a
                  key={index}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={name}
                  className="rounded bg-amber-50 text-blue-800 p-2 hover:bg-[#73FBFD] transition-colors duration-300"
                >
                  {IconComponent ? <IconComponent size={25} /> : null}
                </a>
              );
            })}
          </div>
        </div>

        {/* Footer Form */}
        <div className="footerForm w-[100%] md:w-[30%] lg:w-[25%] mt-10 md:mt-0">
          <h2 className="text-2xl font-bold mb-3 flex items-center gap-2">
            Enquery Form
          </h2>
          <form action="#" method="POST" className="flex flex-col gap-3">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="p-2 border border-gray-300 rounded"
            />
            <input
              type="number"
              name="phone"
              placeholder="Phone Number"
              required
              className="p-2 border border-gray-300 rounded"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              className="p-2 border border-gray-300 rounded"
            />
            <textarea
              name="message"
              placeholder="Your Message"
              className="p-2 border border-gray-300 rounded"
            ></textarea>
            <button
              type="submit"
              className="bg-[#73FBFD] text-black py-2 rounded"
            >
              Submit
            </button>
          </form>
        </div>
      </div>

      {/* COPY RIGHT SECTION */}
      <div className="mx-auto text-center bg-black text-white py-7">
        <p>
          &copy; {new Date().getFullYear()} RGYCSP BIRA Branch. All rights
          Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
