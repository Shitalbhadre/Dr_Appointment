import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

function RightSidebar() {
  return (
    <div className="fixed right-10 bottom-20 z-50 flex flex-col gap-4">

      {/* Call Button */}
      <a
        href="tel:+917769881188"
        className="flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-full shadow-lg transition-all duration-300"
      >
        <FaPhoneAlt />
        <span>Call Us Now!</span>
      </a>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/917769881188"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-full shadow-lg transition-all duration-300"
      >
        <FaWhatsapp />
        <span>Chat With Us</span>
      </a>

    </div>
  );
}

export default RightSidebar;