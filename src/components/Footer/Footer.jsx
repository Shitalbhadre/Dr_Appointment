import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaArrowRight,
} from "react-icons/fa";



import footerBg from "../../assets/Footer-Image.png"; // adjust path if needed

import doctorConfig from "../../config/doctorConfig";

function Footer() {
  return (
    <footer
  className="text-white bg-cover bg-center relative"
  style={{ backgroundImage: `url(${footerBg})` }}
>
  <div className="bg-black/80">

    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

      {/* Contact Us */}
      <div>
        <h3 className="text-2xl sm:text-3xl font-semibold mb-6">CONTACT US</h3>

        <div className="space-y-4 text-gray-300 text-base sm:text-lg">

          <p className="flex gap-3">
            <FaMapMarkerAlt className="mt-1 flex-shrink-0" />
            <span>
              Medistar Superspeciality Amodhini Complex,
              Near Kunal Canary, Sai Canary Road Balewadi,
              Pune 411045
            </span>
          </p>

          <p className="flex gap-3">
            <FaEnvelope className="mt-1 flex-shrink-0" />
            E-Mail Us : {doctorConfig.email}
          </p>

          <p className="flex gap-3">
            <FaPhoneAlt className="mt-1 flex-shrink-0" />
            Balewadi : {doctorConfig.phoneBadevadi}
          </p>

          <p className="flex gap-3">
            <FaPhoneAlt className="mt-1 flex-shrink-0" />
            Somatne : {doctorConfig.phoneSomatne}
          </p>

        </div>

        {/* Social Icons */}
        <div className="flex gap-4 mt-6 flex-wrap">
          <a href={doctorConfig.social.facebook} target="_blank" rel="noopener noreferrer">  
          <div className="bg-blue-600 p-3 rounded">
            <FaFacebookF />
          </div>
          </a>

          <a href={doctorConfig.social.instagram} target="_blank" rel="noopener noreferrer">   
          <div className="bg-pink-500 p-3 rounded">
            <FaInstagram />
          </div>
          </a>

          <a href={doctorConfig.social.youtube} target="_blank" rel="noopener noreferrer">
          <div className="bg-red-600 p-3 rounded">
            <FaYoutube />
          </div>
          </a>
          <div className="bg-blue-700 p-3 rounded">
            <FaLinkedinIn />
          </div>
        </div>
      </div>

      {/* Quick Link 1 */}
      <div>
        <h3 className="text-2xl sm:text-3xl font-semibold mb-6">QUICK LINK</h3>

        <ul className="space-y-3 text-gray-300 text-base sm:text-lg">
          {[
            "Orthopedic Surgeon in Balewadi",
            "Orthopedic Surgeon in Baner",
            "Partial Knee Replacement",
            "High Tibial Osteotomy",
            "Microfracture Surgery",
          ].map((item, index) => (
            <li
              key={index}
              className="flex gap-3 hover:text-orange-500 transition cursor-pointer"
            >
              <FaArrowRight className="mt-1 text-sm flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Quick Link 2 */}
      <div>
        <h3 className="text-2xl sm:text-3xl font-semibold mb-6">QUICK LINK</h3>

        <ul className="space-y-3 text-gray-300 text-base sm:text-lg">
          {[
            "Arthroscopy Surgeon in Pune",
            "Hip Replacement Surgeon in Pune",
            "Joint Replacement Surgeon in Pune",
            "Sports Injuries Treatment in Pune",
            "Knee Replacement Surgeon in Navi Mumbai",
          ].map((item, index) => (
            <li
              key={index}
              className="flex gap-3 hover:text-orange-500 transition cursor-pointer"
            >
              <FaArrowRight className="mt-1 text-sm flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Locations */}
      <div>
        <h3 className="text-2xl sm:text-3xl font-semibold mb-6">LOCATIONS</h3>

        <ul className="space-y-3 text-gray-300 text-base sm:text-lg">
          {[
            "Balewadi",
            "Wakad",
            "Aundh",
            "Bavdhan",
            "Baner",
            "Hinjewadi",
            "Ravet",
          ].map((item, index) => (
            <li
              key={index}
              className="flex gap-3 hover:text-orange-500 transition cursor-pointer"
            >
              <FaArrowRight className="mt-1 text-sm flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>

    </div>

    {/* Bottom Copyright */}
    <div className="border-t bg-black/70 text-center py-4 text-gray-100 text-sm sm:text-lg px-4">
      Copyright © 2025 {doctorConfig.name} | All Rights Reserved |
      Created & Crafted by Itorix Infotech LLP
    </div>

  </div>
</footer>
  );
}

export default Footer;