import {
  FaPhoneAlt,
  FaFacebookF,
  FaYoutube,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

import PlayStore from "../../assets/GooglePlayStore.jpg";
import AppStore from "../../assets/Android-App-Store.jpg";

import doctorConfig from "../../config/doctorConfig";

const TopBar = () => {
  return (
    <div className="w-full bg-[#ff4d00] text-white">
      <div className="px-4 md:px-6 xl:px-10">

        {/* ───────────────────────────────
            MOBILE  (< md)
            4 stacked rows — nothing hidden
        ─────────────────────────────── */}
        <div className="flex md:hidden flex-col py-2 gap-2">

          {/* Row 1 — app badges centered */}
          <div className="flex items-center justify-center gap-3">
            <img src={PlayStore} alt="Google Play" className="h-8 object-contain" />
            <img src={AppStore} alt="App Store" className="h-8 object-contain" />
          </div>

          {/* Row 2 — phone numbers */}
          <div className="flex items-center justify-center gap-4 text-[12px] font-medium flex-wrap">

            <a
              href="tel:+917769881188"
              className="flex items-center gap-1.5"
            >
              <FaPhoneAlt size={11} />
              <span>{doctorConfig.phoneSomatne}</span>
            </a>

            <a
              href={`tel:${doctorConfig.phoneBadevadi}`}
              className="flex items-center gap-1.5"
            >
              <FaPhoneAlt size={11} />
              <span>{doctorConfig.phoneBadevadi}</span>
            </a>

          </div>

          {/* Row 3 — nav links */}
          <div className="flex items-center justify-center text-[11px] font-medium">
            {["Patient Story", "Blogs", "Contact", "Media"].map((label, i, arr) => (
              <a
                key={label}
                href="#"
                className={`px-2 ${i < arr.length - 1 ? "border-r border-dashed border-white/60" : ""} hover:opacity-80 transition`}
              >
                {label === "Contact" ? (
                    <a href="/contact">{label}</a>
                  ) : label === "Media" ? (
                    <a href="/media">{label}</a>
                  ) : label === "Blogs" ? (
                    <a href="/blogs">{label}</a>
                  ) : label}
              </a>
            ))}
          </div>

          {/* Row 4 — socials + CTA */}
          <div className="flex items-center justify-between gap-3 pt-0.5">
            <div className="flex items-center gap-4 text-[16px]">
              <a href={doctorConfig.social.facebook} target="_blank" rel="noopener noreferrer">
                <FaFacebookF className="cursor-pointer hover:opacity-80 transition" />
              </a>

              <a href={doctorConfig.social.youtube} target="_blank" rel="noopener noreferrer">
                <FaYoutube className="cursor-pointer hover:opacity-80 transition" />
              </a>

              <a href={doctorConfig.social.instagram} target="_blank" rel="noopener noreferrer">
                <FaInstagram className="cursor-pointer hover:opacity-80 transition" />
              </a>
              <FaLinkedinIn className="cursor-pointer hover:opacity-80 transition" />
            </div>
            <button className="bg-[#081d4d] px-4 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap hover:bg-[#0d2b72] transition">
              Book An Appointment
            </button>
          </div>

        </div>

        {/* ───────────────────────────────
            TABLET  (md → xl)
            2 compact rows — nothing hidden
        ─────────────────────────────── */}
        <div className="hidden md:flex xl:hidden flex-col py-2.5 gap-2">

          {/* Row 1 — badges · phones · socials */}
          <div className="flex items-center justify-between gap-4">

            <div className="flex items-center gap-3 shrink-0">
              <img src={PlayStore} alt="Google Play" className="h-9 object-contain" />
              <img src={AppStore} alt="App Store" className="h-9 object-contain" />
            </div>

            <div className="flex items-center gap-5 text-[13px] font-medium">
              <a href={`tel:${doctorConfig.phoneSomatne}`} className="flex items-center gap-2">
                <FaPhoneAlt size={12} />
                <span>{doctorConfig.phoneSomatne}</span>
              </a>
              <a href={`tel:${doctorConfig.phoneBadevadi}`} className="flex items-center gap-2">
                <FaPhoneAlt size={12} />
                <span>{doctorConfig.phoneBadevadi}</span>
              </a>
            </div>

            <div className="flex items-center gap-3 text-[18px] shrink-0">

              <a href={doctorConfig.social.facebook} target="_blank" rel="noopener noreferrer">
                <FaFacebookF className="cursor-pointer hover:opacity-80 transition" />
              </a>

              <a href={doctorConfig.social.youtube} target="_blank" rel="noopener noreferrer">
                <FaYoutube className="cursor-pointer hover:opacity-80 transition" />
              </a>

              <a href={doctorConfig.social.instagram} target="_blank" rel="noopener noreferrer">
                <FaInstagram className="cursor-pointer hover:opacity-80 transition" />
              </a>

              <FaLinkedinIn className="cursor-pointer hover:opacity-80 transition" />

            </div>

          </div>

          {/* Row 2 — nav links · CTA */}
          <div className="flex items-center justify-between">

            <div className="flex items-center text-[13px] font-medium">
              {["Patient Story", "Blogs", "Contact", "Media"].map((label, i, arr) => (
                <a
                  key={label}
                  href="#"
                  className={`px-3 ${i < arr.length - 1 ? "border-r border-dashed border-white/60" : ""} hover:opacity-80 transition`}
                >
                  {label === "Contact" ? (
                    <a href="/contact">{label}</a>
                  ) : label === "Media" ? (
                    <a href="/media">{label}</a>
                  ) : label === "Blogs" ? (
                    <a href="/blogs">{label}</a>
                  ) : label}
                </a>
              ))}
            </div>

            <button className="bg-[#081d4d] px-5 py-1.5 rounded-full text-[13px] font-semibold whitespace-nowrap hover:bg-[#0d2b72] transition">
              Book An Appointment
            </button>

          </div>

        </div>

        {/* ───────────────────────────────
            DESKTOP  (xl+)
            Original single-row layout
        ─────────────────────────────── */}
        <div className="hidden xl:flex items-center justify-between h-[75px] gap-2">

          {/* LEFT */}
          <div className="flex items-center gap-4 shrink-0">
            <img src={PlayStore} alt="Google Play" className="h-12 object-contain" />
            <img src={AppStore} alt="App Store" className="h-12 object-contain" />
          </div>

          {/* CENTER */}
          <div className="flex items-center gap-8 text-[15px] font-medium">
            <div className="flex items-center gap-4 whitespace-nowrap">
              <a href={`tel:${doctorConfig.phoneSomatne}`} className="flex items-center gap-2">
                <FaPhoneAlt size={14} />
                <span>{doctorConfig.phoneSomatne}</span>
              </a>
              <a href={`tel:${doctorConfig.phoneBadevadi}`} className="flex items-center gap-2">
                <FaPhoneAlt size={14} />
                <span>{doctorConfig.phoneBadevadi}</span>
              </a>
            </div>

            <div className="flex items-center whitespace-nowrap">
              {["Patient Story", "Blogs", "Contact", "Media"].map((label, i, arr) => (
                <a
                  key={label}
                  href="#"
                  className={`px-3 ${i < arr.length - 1 ? "border-r border-dashed border-white/60" : ""} hover:opacity-80 transition`}
                >
                  {label === "Contact" ? (
                    <a href="/contact">{label}</a>
                  ) : label === "Media" ? (
                    <a href="/media">{label}</a>
                  ) : label === "Blogs" ? (
                    <a href="/blogs">{label}</a>
                  ) : label}
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-4 shrink-0">

            <div className="flex items-center gap-3 text-[20px]">
              <a
                href={doctorConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookF className="cursor-pointer hover:opacity-80 transition" />
              </a>

              <a href={doctorConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
              ><FaYoutube className="cursor-pointer hover:opacity-80 transition" /></a>

              <a href={doctorConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram className="cursor-pointer hover:opacity-80 transition" />
              </a>

              <FaLinkedinIn className="cursor-pointer hover:opacity-80 transition" />
            </div>
            <button className="bg-[#081d4d] px-5 py-2 rounded-full text-[14px] font-semibold whitespace-nowrap shrink-0 hover:bg-[#0d2b72] transition">

              Book An Appointment
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default TopBar;