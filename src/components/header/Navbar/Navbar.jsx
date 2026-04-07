import { useState } from "react";
import { FaChevronDown, FaBars, FaTimes } from "react-icons/fa";
import Logo from "../../../assets/logo.png";
import NavDropdown from "./NavDropdown";
import { dropdownData } from "../../../data/navDropdowns";
import { Link } from "react-router-dom";

import doctorConfig from "../../../config/doctorConfig";
const navItems = [
  { label: "Home", link: "/", active: true },
  { label: doctorConfig.name, link: "/about" },
  { label: "Knee Problems", dropdown: true },
  { label: "Knee Treatment", dropdown: true },
  { label: "Shoulder Problems", dropdown: true },
  { label: "Shoulder Treatment", dropdown: true },
  { label: "Ortho & Trauma", dropdown: true },
  { label: "Robotic Joint" },
]; // ✅ Fix 1 — added missing ];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpenItem, setMobileOpenItem] = useState(null);

  return (
    <div className="w-full bg-white border-b shadow-sm relative z-50">
      <div className="max-w-[1650px] mx-auto px-4 md:px-6 xl:px-8">

        {/* ── Desktop (xl+) ── */}
        <div className="hidden xl:flex items-center h-[100px] justify-between">

          {/* Logo */}
          <div className="flex items-center shrink-0">
            <img src={doctorConfig.images.logo} alt="doctorConfig.name" className="h-[65px] object-contain" />
          </div>

          {/* Nav links */}
          <ul className="flex items-center text-[15px] font-semibold text-gray-800 gap-7">
            {navItems.map(({ label, link, active, dropdown }) => (
              <li
                key={label}
                className="relative"
                onMouseEnter={() => dropdown && setActiveDropdown(label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <div
                  className={`flex items-center gap-1 cursor-pointer transition whitespace-nowrap ${active ? "text-[#ff4d00]" : "hover:text-[#ff4d00]"
                    }`}
                >
                  {label === "Home" ? (
                    <a href="/">Home</a>
                  ) : label === doctorConfig.name ? (
                    <a href="/about">{doctorConfig.name}</a>
                  ) : (
                    label
                  )}
                  {dropdown && <FaChevronDown size={10} />}
                </div>

                {/* Show NavDropdown  on hover */}
                {dropdown && activeDropdown === label && dropdownData[label] && (
                  <NavDropdown sections={dropdownData[label]} />
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* ── Mobile / Tablet ── */}
        <div className="flex xl:hidden items-center justify-between h-[70px]">
          <img src={Logo} alt="Dr Rahul Bade" className="h-[50px] object-contain" />
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-gray-800 text-[24px] p-2 focus:outline-none"
            aria-label="Toggle menu"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      {menuOpen && (
        <div className="xl:hidden bg-white border-t shadow-lg">
          <ul className="flex flex-col text-[15px] font-semibold text-gray-800">
            {navItems.map(({ label, active, dropdown }) => (
              <li key={label} className="border-b border-gray-100">
                <div
                  className={`flex items-center justify-between px-6 py-3.5 cursor-pointer transition ${active ? "text-[#ff4d00]" : "hover:text-[#ff4d00] hover:bg-orange-50"
                    }`}
                  onClick={() => {
                    if (dropdown) {
                      setMobileOpenItem(mobileOpenItem === label ? null : label);
                    } else {
                      setMenuOpen(false);
                    }
                  }}
                >
                  {label === "Home" ? (
                    <a href="/">Home</a>
                  ) : label === doctorConfig.name ? (
                    <a href="/about">{doctorConfig.name}</a>
                  ) : (
                    label
                  )}
                  {dropdown && (
                    <FaChevronDown
                      size={11}
                      className={`text-gray-400 transition-transform ${mobileOpenItem === label ? "rotate-180" : ""
                        }`}
                    />
                  )}
                </div>

                {/* Mobile submenu items */}
                {dropdown && mobileOpenItem === label && dropdownData[label] && (
                  <div className="bg-gray-50 px-6 pb-3">
                    {dropdownData[label].map((section) => (
                      <div key={section.category} className="mt-3">
                        {/* Heading — not clickable */}
                        <p className="font-bold text-gray-800 text-[13px] mb-1">
                          {section.category}
                        </p>
                        {section.items.map((item) => (
                          <a  // ✅ Fix 2 — added missing <a
                            key={item.label}
                            href={item.link}
                            className="flex items-center gap-2 text-gray-600 text-[12px] py-1 hover:text-[#ff4d00]"
                            onClick={() => setMenuOpen(false)}
                          >
                            <span className="text-[#ff4d00]">⊙</span>
                            {label === "Home" ? (
                              <a href="/">Home</a>
                            ) : label === doctorConfig.name ? (
                              <a href="/about">{doctorConfig.name}</a>
                            ) : (
                              label
                            )}
                          </a>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </li>
            ))}

            <li className="px-6 py-4">
              <button className="w-full bg-[#ff4d00] text-white py-3 rounded-full text-[14px] font-semibold hover:bg-[#e64400] transition">
                Book An Appointment
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;